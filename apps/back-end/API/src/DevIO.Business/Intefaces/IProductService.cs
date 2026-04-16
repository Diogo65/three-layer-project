using DevIO.Business.Models;

namespace DevIO.Business.Intefaces
{
    public interface IProductService : IDisposable
    {
        Task Add(Product product);
        Task Update(Product product);
        Task Remove(Guid id);
    }
}