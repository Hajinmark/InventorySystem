namespace InventorySystem.Service
{
    public interface IGenericRepository<T> where T : class
    {
        string GenerateKey();
        Task<IReadOnlyList<T>> GetAll();
    }
}
