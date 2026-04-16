using Asp.Versioning;
using AutoMapper;
using DevIO.Api.Controllers;
using DevIO.Api.Extensions;
using DevIO.Api.ViewModels;
using DevIO.Business.Intefaces;
using DevIO.Business.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace DevIO.Api.V1.Controllers
{
    [Authorize]
    [ApiVersion("1.0")]
    [Route("api/v{version:apiVersion}/products")]
    public class ProductsController : MainController
    {
        private readonly IProductRepository _productRepository;
        private readonly IProductService _productService;
        private readonly IMapper _mapper;
        private readonly IHttpContextAccessor _httpContextAccessor;

        public ProductsController(INotifier notifier, 
                                  IProductRepository productRepository, 
                                  IProductService productService, 
                                  IMapper mapper,
                                  IUser user,
                                  IHttpContextAccessor httpContextAccessor) : base(notifier, user)
        {
            _productRepository = productRepository;
            _productService = productService;
            _mapper = mapper;
            _httpContextAccessor = httpContextAccessor;
        }

        [HttpGet]
        public async Task<IEnumerable<ProductViewModel>> GetAll()
        {
            return _mapper.Map<IEnumerable<ProductViewModel>>(await _productRepository.GetProductsSuppliers());
        }

        [HttpGet("{id:guid}")]
        public async Task<ActionResult<ProductViewModel>> GetById(Guid id)
        {
            var productViewModel = await GetProduct(id);

            if (productViewModel == null) return NotFound();

            return productViewModel;
        }

        [ClaimsAuthorize("Product", "Add")]
        [HttpPost]
        public async Task<ActionResult<ProductViewModel>> Add(ProductViewModel productViewModel)
        {
            if (!ModelState.IsValid) return CustomResponse(ModelState);

            var imageName = Guid.NewGuid() + "_" + productViewModel.Image;
            if (!UploadFile(productViewModel.ImageUpload, imageName))
            {
                return CustomResponse(productViewModel);
            }

            productViewModel.Image = imageName;
            await _productService.Add(_mapper.Map<Product>(productViewModel));

            return CustomResponse(productViewModel);
        }

        [ClaimsAuthorize("Product", "Update")]
        [HttpPut("{id:guid}")]
        public async Task<IActionResult> Atualizar(Guid id, ProductViewModel productViewModel)
        {
            if (id != productViewModel.Id)
            {
                NotifyError("Os ids informados não são iguais!");
                return CustomResponse();
            }

            var ProductUpdate = await GetProduct(id);

            if (string.IsNullOrEmpty(productViewModel.Image))
                productViewModel.Image = ProductUpdate.Image;

            if (!ModelState.IsValid) return CustomResponse(ModelState);

            if (productViewModel.ImageUpload != null)
            {
                var imageName = Guid.NewGuid() + "_" + productViewModel.Image;
                if (!UploadFile(productViewModel.ImageUpload, imageName))
                {
                    return CustomResponse(ModelState);
                }

                ProductUpdate.Image = imageName;
            }

            ProductUpdate.SupplierId = productViewModel.SupplierId;
            ProductUpdate.Name = productViewModel.Name;
            ProductUpdate.Description = productViewModel.Description;
            ProductUpdate.Value = productViewModel.Value;
            ProductUpdate.Active = productViewModel.Active;

            await _productService.Update(_mapper.Map<Product>(ProductUpdate));

            return CustomResponse(productViewModel);
        }

        [ClaimsAuthorize("Product", "Remove")]
        [HttpDelete("{id:guid}")]
        public async Task<ActionResult<ProductViewModel>> Delete(Guid id)
        {
            var producst = await GetProduct(id);

            if (producst == null) return NotFound();

            await _productService.Remove(id);

            return CustomResponse(producst);
        }

        private async Task<ProductViewModel> GetProduct(Guid id)
        {
            return _mapper.Map<ProductViewModel>(await _productRepository.GetProductSupplier(id));
        }

        private bool UploadFile(string file, string imageName)
        {
            if (string.IsNullOrEmpty(file))
            {
                NotifyError("Forneça uma imagem para este produto!");
                return false;
            }

            var imageDataByteArray = Convert.FromBase64String(file);

            var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", imageName);

            if (System.IO.File.Exists(filePath))
            {
                NotifyError("Já existe um arquivo com este nome!");
                return false;
            }

            System.IO.File.WriteAllBytes(filePath, imageDataByteArray);

            return true;
        }

        #region UploadAlternativo

        [ClaimsAuthorize("Produto", "Adicionar")]
        [HttpPost("Add")]
        public async Task<ActionResult<ProductViewModel>> AddAlternative(
            // Binder personalizado para envio de IFormFile e ViewModel dentro de um FormData compatível com .NET Core 3.1 ou superior (system.text.json)
            [ModelBinder(BinderType = typeof(ProductModelBinder))] 
            ProductImageViewModel productViewModel)
        {
            if (!ModelState.IsValid) return CustomResponse(ModelState);

            var imgPrefixo = Guid.NewGuid() + "_";
            if (!await UploadAlternativeFile(productViewModel.ImageUpload, imgPrefixo))
            {
                return CustomResponse(ModelState);
            }

            productViewModel.Image = imgPrefixo + productViewModel.ImageUpload.FileName;
            await _productService.Add(_mapper.Map<Product>(productViewModel));

            return CustomResponse(productViewModel);
        }
        
        [RequestSizeLimit(40000000)]
        //[DisableRequestSizeLimit]
        [HttpPost("image")]
        public ActionResult AddImage(IFormFile file)
        {
            return Ok(file);
        }

        private async Task<bool> UploadAlternativeFile(IFormFile file, string imgPrefix)
        {
            if (file == null || file.Length == 0)
            {
                NotifyError("Forneça uma imagem para este produto!");
                return false;
            }

            var path = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", imgPrefix + file.FileName);

            if (System.IO.File.Exists(path))
            {
                NotifyError("Já existe um arquivo com este nome!");
                return false;
            }

            using (var stream = new FileStream(path, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            return true;
        }      

        #endregion
    }
}