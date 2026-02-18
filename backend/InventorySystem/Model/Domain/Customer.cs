using DocumentFormat.OpenXml.Bibliography;
using DocumentFormat.OpenXml.Office2016.Drawing.ChartDrawing;
using DocumentFormat.OpenXml.Spreadsheet;
using DocumentFormat.OpenXml.Wordprocessing;
using InventorySystem.Model.Common;

namespace InventorySystem.Model.Domain
{
    public class Customer : CoreEntity
    {
        public int CustomerID { get; set; }
        public string CustomerCode { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
        public string ? PhoneNumber { get; set; }
        public string ? Address { get; set; }
        public string ? City { get; set; }

        public ICollection<Orders> Orders { get; set; }

    }
}
