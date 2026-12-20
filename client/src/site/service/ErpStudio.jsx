import { useState } from "react";
import { Boxes, FileText, PlusCircle, ShieldCheck, Users } from "lucide-react";

const depts = [
  { id: "sales", label: "Sales & Orders", icon: PlusCircle },
  { id: "inventory", label: "Inventory", icon: Boxes },
  { id: "finance", label: "Finance & Billing", icon: FileText },
  { id: "hr", label: "HR & Roles", icon: Users },
];

const initialStock = [
  { sku: "SKU-101", name: "Solar Inverter 5kW", qty: 18, price: 42000 },
  { sku: "SKU-204", name: "Smart Energy Meter", qty: 42, price: 6500 },
  { sku: "SKU-309", name: "Mounting Kit Pro", qty: 27, price: 8200 },
];

export default function ErpStudio() {
  const [dept, setDept] = useState("sales");
  const [stock, setStock] = useState(initialStock);
  const [orders, setOrders] = useState([
    { id: "ORD-408", customer: "Zenith Sports Arena", item: "Smart Energy Meter", qty: 4, total: 26000, status: "Invoiced" },
  ]);
  const [selectedSku, setSelectedSku] = useState("SKU-101");
  const [orderQty, setOrderQty] = useState(2);
  const [customerName, setCustomerName] = useState("Sunrise Infra Pvt Ltd");

  function createOrder(e) {
    e.preventDefault();
    const product = stock.find((s) => s.sku === selectedSku);
    if (!product || product.qty < orderQty) return;

    setStock((prev) =>
      prev.map((s) => (s.sku === selectedSku ? { ...s, qty: s.qty - orderQty } : s))
    );
    const newOrder = {
      id: `ORD-${409 + orders.length}`,
      customer: customerName || "Sample Client",
      item: product.name,
      qty: orderQty,
      total: product.price * orderQty,
      status: "Invoiced",
    };
    setOrders((prev) => [newOrder, ...prev]);
    setDept("finance");
  }

  return (
    <section id="interactive-lab" className="svc-section svc-lab">
      <div className="svc-shell">
        <div className="svc-lab-header">
          <div>
            <span className="svc-eyebrow">Interactive Mini-ERP Dashboard</span>
            <h2>Create a sample order and watch inventory &amp; billing update together</h2>
            <p>
              Switch between departments, place a sample order, and see stock deduct and an invoice
              generate automatically.
            </p>
          </div>
        </div>

        <div className="erp-shell">
          <div className="erp-dept-bar" role="tablist" aria-label="ERP departments">
            {depts.map((d) => {
              const Icon = d.icon;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={dept === d.id}
                  onClick={() => setDept(d.id)}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{d.label}</span>
                </button>
              );
            })}
          </div>

          <div className="erp-body">
            {dept === "sales" && (
              <form className="erp-order-form" onSubmit={createOrder}>
                <h3>Create Sample Sales Order</h3>
                <div className="erp-form-row">
                  <label>
                    Customer
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      maxLength={40}
                    />
                  </label>
                  <label>
                    Product
                    <select value={selectedSku} onChange={(e) => setSelectedSku(e.target.value)}>
                      {stock.map((s) => (
                        <option key={s.sku} value={s.sku}>
                          {s.name} ({s.qty} in stock)
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Qty
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={orderQty}
                      onChange={(e) => setOrderQty(Math.max(1, Number(e.target.value)))}
                    />
                  </label>
                </div>
                <button type="submit" className="svc-btn-primary">
                  Confirm Order &amp; Generate Invoice
                </button>
              </form>
            )}

            {dept === "inventory" && (
              <div className="erp-table-wrap">
                <h3>Live Inventory Ledger</h3>
                <table className="erp-table">
                  <thead>
                    <tr>
                      <th>SKU</th>
                      <th>Item</th>
                      <th>Available Qty</th>
                      <th>Unit Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stock.map((s) => (
                      <tr key={s.sku}>
                        <td>{s.sku}</td>
                        <td>{s.name}</td>
                        <td><strong>{s.qty}</strong></td>
                        <td>₹{s.price.toLocaleString("en-IN")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {dept === "finance" && (
              <div className="erp-table-wrap">
                <h3>Generated Invoices &amp; Orders</h3>
                <table className="erp-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Item &amp; Qty</th>
                      <th>Total (Illustrative)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td>{o.id}</td>
                        <td>{o.customer}</td>
                        <td>{o.item} × {o.qty}</td>
                        <td>₹{o.total.toLocaleString("en-IN")}</td>
                        <td><span className="erp-status">{o.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {dept === "hr" && (
              <div className="erp-roles-grid">
                {[
                  ["Sales Rep", "Can create quotes & view available stock; cannot edit cost margins."],
                  ["Warehouse Lead", "Can update stock-in/dispatch; cannot view payroll or financials."],
                  ["Finance Manager", "Can issue GST invoices, reconcile payments & export ledgers."],
                ].map(([role, perm]) => (
                  <div key={role} className="erp-role-card">
                    <ShieldCheck size={18} aria-hidden="true" />
                    <strong>{role}</strong>
                    <p>{perm}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
