import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  LayoutDashboard, Package, GraduationCap, LogOut, Plus, Pencil, Trash2,
  Menu, X, Save, XCircle, Eye, Star,
} from "lucide-react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  type Product, type Program,
  getProducts, getPrograms, saveProducts, savePrograms, seedDefaultData,
} from "@/lib/defaultData";

const ADMIN_EMAIL = "mleelakoteswari@gmail.com";
const ADMIN_PASS = "LeelaKoteswari";
const AUTH_KEY = "leela_admin_auth";

/* ─── LOGIN ─── */
const LoginForm = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
        sessionStorage.setItem(AUTH_KEY, "true");
        toast.success("Welcome back, Admin!");
        onLogin();
      } else {
        toast.error("Invalid login credentials");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5 rounded-2xl bg-card p-8 shadow-lg border border-border">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <LayoutDashboard className="h-7 w-7 text-primary" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Admin Login</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to manage your content</p>
        </div>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required
          className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40 transition" />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required
          className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40 transition" />
        <button type="submit" disabled={loading}
          className="w-full rounded-xl bg-hero-gradient py-3 text-sm font-semibold text-primary-foreground transition-all active:scale-[0.97] disabled:opacity-60">
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" /> Signing in…
            </span>
          ) : "Sign In"}
        </button>
      </form>
    </div>
  );
};

/* ─── SIDEBAR ─── */
type Tab = "dashboard" | "products" | "programs";

const sidebarItems: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "products", label: "Products", icon: Package },
  { key: "programs", label: "Programs", icon: GraduationCap },
];

const Sidebar = ({ tab, setTab, onLogout, open, setOpen }: {
  tab: Tab; setTab: (t: Tab) => void; onLogout: () => void; open: boolean; setOpen: (o: boolean) => void;
}) => (
  <>
    {open && <div className="fixed inset-0 z-40 bg-black/30 md:hidden" onClick={() => setOpen(false)} />}
    <aside className={`fixed left-0 top-0 z-50 flex h-full w-64 flex-col border-r border-border bg-card transition-transform duration-300 md:sticky md:top-0 md:z-auto md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="font-heading text-lg font-bold text-foreground">Admin Panel</h2>
        <button onClick={() => setOpen(false)} className="md:hidden text-muted-foreground"><X className="h-5 w-5" /></button>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {sidebarItems.map(s => (
          <button key={s.key} onClick={() => { setTab(s.key); setOpen(false); }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${tab === s.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}>
            <s.icon className="h-4 w-4" /> {s.label}
          </button>
        ))}
      </nav>
      <div className="border-t border-border p-3">
        <button onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </aside>
  </>
);

/* ─── PRODUCT FORM ─── */
const ProductForm = ({ item, onSave, onCancel }: { item: Product | null; onSave: (p: Product) => void; onCancel: () => void }) => {
  const [name, setName] = useState(item?.name || "");
  const [price, setPrice] = useState(item?.price?.toString() || "");
  const [image, setImage] = useState(item?.image || "");
  const [description, setDescription] = useState(item?.description || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ id: item?.id || Date.now().toString(), name, price: Number(price), image, description });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-heading text-lg font-semibold text-foreground">{item ? "Edit Product" : "Add Product"}</h3>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Product Name" required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Price (₹)" type="number" required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      <input value={image} onChange={e => setImage(e.target.value)} placeholder="Image URL" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" rows={3} required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40 resize-none" />
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="flex items-center gap-2 rounded-xl bg-hero-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.97] transition-transform">
          <Save className="h-4 w-4" /> {item ? "Update" : "Add"}
        </button>
        <button type="button" onClick={onCancel} className="flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm text-muted-foreground hover:bg-secondary transition-colors">
          <XCircle className="h-4 w-4" /> Cancel
        </button>
      </div>
    </form>
  );
};

/* ─── PROGRAM FORM ─── */
const ProgramForm = ({ item, onSave, onCancel }: { item: Program | null; onSave: (p: Program) => void; onCancel: () => void }) => {
  const [title, setTitle] = useState(item?.title || "");
  const [price, setPrice] = useState(item?.price?.toString() || "");
  const [image, setImage] = useState(item?.image || "");
  const [description, setDescription] = useState(item?.description || "");
  const [duration, setDuration] = useState(item?.duration || "");
  const [reviewsText, setReviewsText] = useState(item?.reviews?.map(r => `${r.name}: ${r.text}`).join("\n") || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const reviews = reviewsText.split("\n").filter(Boolean).map(line => {
      const [name, ...rest] = line.split(":");
      return { name: name.trim(), text: rest.join(":").trim(), rating: 5 };
    });
    onSave({ id: item?.id || Date.now().toString(), title, price: Number(price), image, description, duration, reviews });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-heading text-lg font-semibold text-foreground">{item ? "Edit Program" : "Add Program"}</h3>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      <div className="grid gap-4 sm:grid-cols-2">
        <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Price (₹)" type="number" required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
        <input value={duration} onChange={e => setDuration(e.target.value)} placeholder="Duration (e.g. 1 Month)" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      </div>
      <input value={image} onChange={e => setImage(e.target.value)} placeholder="Image URL" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" rows={3} required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40 resize-none" />
      <textarea value={reviewsText} onChange={e => setReviewsText(e.target.value)} placeholder="Reviews (one per line — Name: Review text)" rows={3} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40 resize-none" />
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="flex items-center gap-2 rounded-xl bg-hero-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.97] transition-transform">
          <Save className="h-4 w-4" /> {item ? "Update" : "Add"}
        </button>
        <button type="button" onClick={onCancel} className="flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm text-muted-foreground hover:bg-secondary transition-colors">
          <XCircle className="h-4 w-4" /> Cancel
        </button>
      </div>
    </form>
  );
};

/* ─── DASHBOARD VIEW ─── */
const DashboardView = ({ products, programs }: { products: Product[]; programs: Program[] }) => (
  <div className="space-y-6">
    <h2 className="font-heading text-2xl font-bold text-foreground">Dashboard</h2>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[
        { label: "Total Products", count: products.length, icon: Package, color: "bg-primary/10 text-primary" },
        { label: "Total Programs", count: programs.length, icon: GraduationCap, color: "bg-accent/20 text-accent-foreground" },
        { label: "Total Reviews", count: programs.reduce((s, p) => s + (p.reviews?.length || 0), 0), icon: Star, color: "bg-amber-100 text-amber-600" },
      ].map(c => (
        <div key={c.label} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${c.color}`}>
            <c.icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{c.count}</p>
            <p className="text-sm text-muted-foreground">{c.label}</p>
          </div>
        </div>
      ))}
    </div>
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-heading text-lg font-semibold text-foreground mb-3">Quick Overview</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        Welcome to the admin panel. Use the sidebar to manage your products and programs. All data is saved in your browser and persists after refresh.
      </p>
    </div>
  </div>
);

/* ─── PRODUCTS VIEW ─── */
const ProductsView = ({ products, setProducts }: { products: Product[]; setProducts: (p: Product[]) => void }) => {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSave = (p: Product) => {
    const updated = editing ? products.map(i => i.id === p.id ? p : i) : [...products, p];
    setProducts(updated);
    saveProducts(updated);
    setShowForm(false);
    setEditing(null);
    toast.success(editing ? "Product updated" : "Product added");
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    const updated = products.filter(i => i.id !== deleteId);
    setProducts(updated);
    saveProducts(updated);
    setDeleteId(null);
    toast.success("Product deleted");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-2xl font-bold text-foreground">Products</h2>
        {!showForm && (
          <button onClick={() => { setEditing(null); setShowForm(true); }}
            className="flex items-center gap-2 rounded-xl bg-hero-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.97] transition-transform">
            <Plus className="h-4 w-4" /> Add Product
          </button>
        )}
      </div>

      {showForm && <ProductForm item={editing} onSave={handleSave} onCancel={() => { setShowForm(false); setEditing(null); }} />}

      {products.length === 0 && !showForm && (
        <p className="py-12 text-center text-muted-foreground">No products yet. Click "Add Product" to get started.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {products.map(p => (
          <div key={p.id} className="group flex flex-col rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-shadow hover:shadow-md">
            {p.image && (
              <div className="aspect-video overflow-hidden bg-secondary">
                <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-semibold text-foreground line-clamp-1">{p.name}</h3>
              <p className="mt-1 flex-1 text-xs text-muted-foreground line-clamp-2">{p.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-lg font-bold text-primary">₹{p.price}</span>
                <div className="flex gap-1">
                  <button onClick={() => { setEditing(p); setShowForm(true); }}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-secondary transition-colors active:scale-95">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button onClick={() => setDeleteId(p.id)}
                    className="rounded-lg p-2 text-destructive hover:bg-destructive/10 transition-colors active:scale-95">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone. The product will be permanently removed.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

/* ─── PROGRAMS VIEW ─── */
const ProgramsView = ({ programs, setPrograms }: { programs: Program[]; setPrograms: (p: Program[]) => void }) => {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Program | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSave = (p: Program) => {
    const updated = editing ? programs.map(i => i.id === p.id ? p : i) : [...programs, p];
    setPrograms(updated);
    savePrograms(updated);
    setShowForm(false);
    setEditing(null);
    toast.success(editing ? "Program updated" : "Program added");
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    const updated = programs.filter(i => i.id !== deleteId);
    setPrograms(updated);
    savePrograms(updated);
    setDeleteId(null);
    toast.success("Program deleted");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-2xl font-bold text-foreground">Programs</h2>
        {!showForm && (
          <button onClick={() => { setEditing(null); setShowForm(true); }}
            className="flex items-center gap-2 rounded-xl bg-hero-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.97] transition-transform">
            <Plus className="h-4 w-4" /> Add Program
          </button>
        )}
      </div>

      {showForm && <ProgramForm item={editing} onSave={handleSave} onCancel={() => { setShowForm(false); setEditing(null); }} />}

      {programs.length === 0 && !showForm && (
        <p className="py-12 text-center text-muted-foreground">No programs yet. Click "Add Program" to get started.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {programs.map(p => (
          <div key={p.id} className="group flex flex-col rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-shadow hover:shadow-md">
            {p.image && (
              <div className="aspect-video overflow-hidden bg-secondary">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-foreground line-clamp-1">{p.title}</h3>
                <span className="shrink-0 text-lg font-bold text-primary">₹{p.price}</span>
              </div>
              {p.duration && <span className="mt-1 inline-block w-fit rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">{p.duration}</span>}
              <p className="mt-2 flex-1 text-xs text-muted-foreground line-clamp-2">{p.description}</p>
              {p.reviews && p.reviews.length > 0 && (
                <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                  <Eye className="h-3 w-3" /> {p.reviews.length} review{p.reviews.length > 1 ? "s" : ""}
                </div>
              )}
              <div className="mt-3 flex justify-end gap-1">
                <button onClick={() => { setEditing(p); setShowForm(true); }}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-secondary transition-colors active:scale-95">
                  <Pencil className="h-4 w-4" />
                </button>
                <button onClick={() => setDeleteId(p.id)}
                  className="rounded-lg p-2 text-destructive hover:bg-destructive/10 transition-colors active:scale-95">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone. The program will be permanently removed.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

/* ─── MAIN PAGE ─── */
const AdminPage = () => {
  const [authed, setAuthed] = useState(sessionStorage.getItem(AUTH_KEY) === "true");
  const [tab, setTab] = useState<Tab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    seedDefaultData();
    setProducts(getProducts());
    setPrograms(getPrograms());
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setAuthed(false);
    toast.success("Logged out");
  };

  if (!authed) return <LoginForm onLogin={() => setAuthed(true)} />;

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      <Sidebar tab={tab} setTab={setTab} onLogout={handleLogout} open={sidebarOpen} setOpen={setSidebarOpen} />

      <div className="flex-1 min-w-0">
        {/* Top bar */}
        <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-background/80 backdrop-blur-md px-4 py-3 md:px-6">
          <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 text-foreground md:hidden active:scale-95 transition-transform">
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="font-heading text-lg font-semibold text-foreground capitalize">{tab}</h1>
        </div>

        <div className="p-4 md:p-6 lg:p-8">
          {tab === "dashboard" && <DashboardView products={products} programs={programs} />}
          {tab === "products" && <ProductsView products={products} setProducts={setProducts} />}
          {tab === "programs" && <ProgramsView programs={programs} setPrograms={setPrograms} />}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
