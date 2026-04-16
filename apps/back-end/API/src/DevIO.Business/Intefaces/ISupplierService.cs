using DevIO.Business.Models;

namespace DevIO.Business.Intefaces
{
    public interface ISupplierService : IDisposable
    {
        Task Add(Supplier supplier);
        Task Update(Supplier supplier);
        Task Remove(Guid id);

        Task UpdateAddress(Address address);
    }
}