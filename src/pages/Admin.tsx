import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Pencil, Trash2, LogOut, Package, GraduationCap } from "lucide-react";
import { toast } from "sonner";

// Simple client-side auth (NOT secure for production)
const ADMIN_EMAIL = "mleelakoteswari@gmail.com";
const ADMIN_PASS = "LeelaKoteswari";
const AUTH_KEY = "leela_admin_auth";

interface Item {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  reviews: string;
}

const getItems = (key: string): Item[] => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};
const saveItems = (key: string, items: Item[]) => localStorage.setItem(key, JSON.stringify(items));

const AdminPage = () => {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<"products" | "programs">("products");
  const [products, setProducts] = useState<Item[]>([]);
  const [programs, setPrograms] = useState<Item[]>([]);
  const [editing, setEditing] = useState<Item | null>(null);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem(AUTH_KEY) === "true") setAuthed(true);
    setProducts(getItems("leela_products"));
    setPrograms(getItems("leela_programs"));
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      sessionStorage.setItem(AUTH_KEY, "true");
      setAuthed(true);
      toast.success("Logged in successfully");
    } else {
      toast.error("Invalid credentials");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setAuthed(false);
  };

  const currentItems = tab === "products" ? products : programs;
  const setCurrentItems = tab === "products" ? setProducts : setPrograms;
  const storageKey = tab === "products" ? "leela_products" : "leela_programs";

  const handleSave = (item: Item) => {
    let updated: Item[];
    if (editing) {
      updated = currentItems.map((i) => (i.id === item.id ? item : i));
    } else {
      updated = [...currentItems, { ...item, id: Date.now().toString() }];
    }
    setCurrentItems(updated);
    saveItems(storageKey, updated);
    setShowForm(false);
    setEditing(null);
    toast.success(editing ? "Updated successfully" : "Added successfully");
  };

  const handleDelete = (id: string) => {
    const updated = currentItems.filter((i) => i.id !== id);
    setCurrentItems(updated);
    saveItems(storageKey, updated);
    toast.success("Deleted successfully");
  };

  if (!authed) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4 rounded-2xl bg-card p-8 shadow-lg border border-border">
          <h1 className="font-heading text-2xl font-bold text-foreground text-center">Admin Login</h1>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            required
          />
          <button type="submit" className="w-full rounded-lg bg-hero-gradient py-3 text-sm font-semibold text-primary-foreground active:scale-[0.97] transition-transform">
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="section-padding">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <h1 className="font-heading text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <button onClick={handleLogout} className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-secondary transition-colors active:scale-[0.97]">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex gap-2">
          {[
            { key: "products" as const, icon: Package, label: "Products" },
            { key: "programs" as const, icon: GraduationCap, label: "Programs" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => { setTab(t.key); setShowForm(false); setEditing(null); }}
              className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${tab === t.key ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </div>

        {/* Add Button */}
        <div className="mt-6">
          <button
            onClick={() => { setEditing(null); setShowForm(true); }}
            className="flex items-center gap-2 rounded-lg bg-hero-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.97] transition-transform"
          >
            <Plus className="h-4 w-4" /> Add {tab === "products" ? "Product" : "Program"}
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <ItemForm
            item={editing}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditing(null); }}
          />
        )}

        {/* List */}
        <div className="mt-6 space-y-4">
          {currentItems.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No {tab} added yet.</p>
          )}
          {currentItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
              <div>
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">₹{item.price}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditing(item); setShowForm(true); }} className="rounded-lg p-2 text-muted-foreground hover:bg-secondary transition-colors active:scale-[0.95]">
                  <Pencil className="h-4 w-4" />
                </button>
                <button onClick={() => handleDelete(item.id)} className="rounded-lg p-2 text-destructive hover:bg-destructive/10 transition-colors active:scale-[0.95]">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ItemForm = ({ item, onSave, onCancel }: { item: Item | null; onSave: (i: Item) => void; onCancel: () => void }) => {
  const [title, setTitle] = useState(item?.title || "");
  const [description, setDescription] = useState(item?.description || "");
  const [price, setPrice] = useState(item?.price?.toString() || "");
  const [image, setImage] = useState(item?.image || "");
  const [reviews, setReviews] = useState(item?.reviews || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ id: item?.id || "", title, description, price: Number(price), image, reviews });
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3 rounded-xl border border-border bg-card p-6">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" rows={3} required className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring resize-none" />
      <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price (₹)" type="number" required className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
      <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Image URL" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
      <textarea value={reviews} onChange={(e) => setReviews(e.target.value)} placeholder="Customer reviews (one per line)" rows={2} className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring resize-none" />
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-hero-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.97] transition-transform">
          {item ? "Update" : "Add"}
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg border border-border px-5 py-2.5 text-sm text-muted-foreground hover:bg-secondary transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AdminPage;
