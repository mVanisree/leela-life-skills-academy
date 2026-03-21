import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import {
  LayoutDashboard, Package, GraduationCap, LogOut, Plus, Pencil, Trash2,
  Menu, X, Save, XCircle, Star, Upload, Lock, Image as ImageIcon, MessageSquare,
} from "lucide-react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Product {
  id: string;
  name: string;
  price: number;
  striked_price: number;
  image_url: string;
  description: string;
  reviews: { name: string; text: string; rating: number }[];
}

interface Program {
  id: string;
  title: string;
  price: number;
  striked_price: number;
  image_url: string;
  description: string;
  duration: string;
  reviews: { name: string; text: string; rating: number }[];
}

interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  created_at: string;
}

/* ─── IMAGE UPLOAD HELPER ─── */
const uploadImage = async (file: File): Promise<string> => {
  const ext = file.name.split(".").pop();
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from("images").upload(path, file);
  if (error) throw error;
  const { data } = supabase.storage.from("images").getPublicUrl(path);
  return data.publicUrl;
};

/* ─── IMAGE UPLOAD COMPONENT ─── */
const ImageUpload = ({ currentUrl, onUploaded }: { currentUrl: string; onUploaded: (url: string) => void }) => {
  const [preview, setPreview] = useState(currentUrl);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const url = await uploadImage(file);
      onUploaded(url);
      setPreview(url);
      toast.success("Image uploaded");
    } catch {
      toast.error("Failed to upload image");
      setPreview(currentUrl);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      {preview && (
        <div className="relative aspect-video w-full max-w-xs overflow-hidden rounded-xl border border-border bg-secondary">
          <img src={preview} alt="Preview" className="h-full w-full object-cover" />
        </div>
      )}
      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-muted-foreground hover:bg-secondary transition-colors">
        <Upload className="h-4 w-4" />
        {uploading ? "Uploading…" : "Choose Image"}
        <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
      </label>
    </div>
  );
};

/* ─── LOGIN ─── */
const LoginForm = ({ onLogin }: { onLogin: (u: User) => void }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast.error("Invalid login credentials");
    } else if (data.user) {
      toast.success("Welcome back, Admin!");
      onLogin(data.user);
    }
    setLoading(false);
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setSending(true);
    const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Password reset link sent to your email");
      setShowForgot(false);
    }
    setSending(false);
  };

  if (showForgot) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center px-4">
        <form onSubmit={handleForgotPassword} className="w-full max-w-md space-y-5 rounded-2xl bg-card p-8 shadow-lg border border-border">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Lock className="h-7 w-7 text-primary" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-foreground">Reset Password</h1>
            <p className="mt-1 text-sm text-muted-foreground">Enter your email to receive a reset link</p>
          </div>
          <input type="email" placeholder="Email" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} required
            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40 transition" />
          <button type="submit" disabled={sending}
            className="w-full rounded-xl bg-hero-gradient py-3 text-sm font-semibold text-primary-foreground transition-all active:scale-[0.97] disabled:opacity-60">
            {sending ? "Sending…" : "Send Reset Link"}
          </button>
          <button type="button" onClick={() => setShowForgot(false)} className="w-full text-sm text-primary hover:underline">
            Back to Login
          </button>
        </form>
      </div>
    );
  }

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
        <button type="button" onClick={() => setShowForgot(true)} className="w-full text-sm text-primary hover:underline">
          Forgot Password?
        </button>
      </form>
    </div>
  );
};

/* ─── CHANGE PASSWORD ─── */
const ChangePasswordForm = ({ onClose }: { onClose: () => void }) => {
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    if (newPassword !== confirm) { toast.error("Passwords do not match"); return; }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) toast.error(error.message);
    else { toast.success("Password updated successfully"); onClose(); }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-heading text-lg font-semibold text-foreground">Change Password</h3>
      <input type="password" placeholder="New Password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      <input type="password" placeholder="Confirm New Password" value={confirm} onChange={e => setConfirm(e.target.value)} required
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={loading}
          className="flex items-center gap-2 rounded-xl bg-hero-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.97] transition-transform disabled:opacity-60">
          <Lock className="h-4 w-4" /> {loading ? "Updating…" : "Update Password"}
        </button>
        <button type="button" onClick={onClose} className="flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm text-muted-foreground hover:bg-secondary transition-colors">
          <XCircle className="h-4 w-4" /> Cancel
        </button>
      </div>
    </form>
  );
};

/* ─── SIDEBAR ─── */
type Tab = "dashboard" | "products" | "programs" | "testimonials" | "settings";

const sidebarItems: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "products", label: "Products", icon: Package },
  { key: "programs", label: "Programs", icon: GraduationCap },
  { key: "testimonials", label: "Testimonials", icon: MessageSquare },
  { key: "settings", label: "Settings", icon: Lock },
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
const ProductForm = ({ item, onSave, onCancel }: { item: Product | null; onSave: (p: Omit<Product, "id"> & { id?: string }) => void; onCancel: () => void }) => {
  const [name, setName] = useState(item?.name || "");
  const [price, setPrice] = useState(item?.price?.toString() || "");
  const [strikedPrice, setStrikedPrice] = useState(item?.striked_price?.toString() || "");
  const [imageUrl, setImageUrl] = useState(item?.image_url || "");
  const [description, setDescription] = useState(item?.description || "");
  const [reviewsText, setReviewsText] = useState(item?.reviews?.map(r => `${r.name}: ${r.text}`).join("\n") || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const reviews = reviewsText.split("\n").filter(Boolean).map(line => {
      const [rName, ...rest] = line.split(":");
      return { name: rName.trim(), text: rest.join(":").trim(), rating: 5 };
    });
    onSave({ ...(item?.id ? { id: item.id } : {}), name, price: Number(price), striked_price: Number(strikedPrice) || 0, image_url: imageUrl, description, reviews });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-heading text-lg font-semibold text-foreground">{item ? "Edit Product" : "Add Product"}</h3>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Product Name" required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      <div className="grid gap-4 sm:grid-cols-2">
        <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Actual Price (₹)" type="number" required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
        <input value={strikedPrice} onChange={e => setStrikedPrice(e.target.value)} placeholder="Original Price / MRP (₹)" type="number" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      </div>
      <ImageUpload currentUrl={imageUrl} onUploaded={setImageUrl} />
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

/* ─── PROGRAM FORM ─── */
const ProgramForm = ({ item, onSave, onCancel }: { item: Program | null; onSave: (p: Omit<Program, "id"> & { id?: string }) => void; onCancel: () => void }) => {
  const [title, setTitle] = useState(item?.title || "");
  const [price, setPrice] = useState(item?.price?.toString() || "");
  const [strikedPrice, setStrikedPrice] = useState(item?.striked_price?.toString() || "");
  const [imageUrl, setImageUrl] = useState(item?.image_url || "");
  const [description, setDescription] = useState(item?.description || "");
  const [duration, setDuration] = useState(item?.duration || "");
  const [reviewsText, setReviewsText] = useState(item?.reviews?.map(r => `${r.name}: ${r.text}`).join("\n") || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const reviews = reviewsText.split("\n").filter(Boolean).map(line => {
      const [rName, ...rest] = line.split(":");
      return { name: rName.trim(), text: rest.join(":").trim(), rating: 5 };
    });
    onSave({ ...(item?.id ? { id: item.id } : {}), title, price: Number(price), striked_price: Number(strikedPrice) || 0, image_url: imageUrl, description, duration, reviews });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-heading text-lg font-semibold text-foreground">{item ? "Edit Program" : "Add Program"}</h3>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      <div className="grid gap-4 sm:grid-cols-3">
        <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Actual Price (₹)" type="number" required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
        <input value={strikedPrice} onChange={e => setStrikedPrice(e.target.value)} placeholder="Original / MRP (₹)" type="number" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
        <input value={duration} onChange={e => setDuration(e.target.value)} placeholder="Duration (e.g. 1 Month)" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      </div>
      <ImageUpload currentUrl={imageUrl} onUploaded={setImageUrl} />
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

/* ─── TESTIMONIAL FORM ─── */
const TestimonialForm = ({ item, onSave, onCancel }: { item: Testimonial | null; onSave: (t: Omit<Testimonial, "id" | "created_at"> & { id?: string }) => void; onCancel: () => void }) => {
  const [name, setName] = useState(item?.name || "");
  const [text, setText] = useState(item?.text || "");
  const [rating, setRating] = useState(item?.rating?.toString() || "5");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...(item?.id ? { id: item.id } : {}), name, text, rating: Number(rating) || 5 });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-heading text-lg font-semibold text-foreground">{item ? "Edit Testimonial" : "Add Testimonial"}</h3>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Client Name" required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40" />
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Testimonial text" rows={3} required className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40 resize-none" />
      <div>
        <label className="text-sm font-medium text-foreground">Rating</label>
        <div className="mt-2 flex gap-1">
          {[1, 2, 3, 4, 5].map(r => (
            <button key={r} type="button" onClick={() => setRating(r.toString())}
              className="transition-transform active:scale-90">
              <Star className={`h-6 w-6 ${r <= Number(rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />
            </button>
          ))}
        </div>
      </div>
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
const DashboardView = ({ products, programs, testimonials }: { products: Product[]; programs: Program[]; testimonials: Testimonial[] }) => (
  <div className="space-y-6">
    <h2 className="font-heading text-2xl font-bold text-foreground">Dashboard</h2>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[
        { label: "Total Products", count: products.length, icon: Package, color: "bg-primary/10 text-primary" },
        { label: "Total Programs", count: programs.length, icon: GraduationCap, color: "bg-accent/20 text-accent-foreground" },
        { label: "Testimonials", count: testimonials.length, icon: MessageSquare, color: "bg-emerald-100 text-emerald-600" },
        { label: "Total Reviews", count: products.reduce((s, p) => s + (p.reviews?.length || 0), 0) + programs.reduce((s, p) => s + (p.reviews?.length || 0), 0), icon: Star, color: "bg-amber-100 text-amber-600" },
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
        Welcome to the admin panel. Use the sidebar to manage your products, programs, and testimonials. All data is stored securely in the cloud.
      </p>
    </div>
  </div>
);

/* ─── PRODUCTS VIEW ─── */
const ProductsView = ({ products, reload }: { products: Product[]; reload: () => void }) => {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSave = async (p: Omit<Product, "id"> & { id?: string }) => {
    const payload = { name: p.name, price: p.price, striked_price: p.striked_price, image_url: p.image_url, description: p.description, reviews: p.reviews as any };
    if (p.id) {
      const { error } = await supabase.from("products").update(payload).eq("id", p.id);
      if (error) { toast.error("Failed to update"); return; }
      toast.success("Product updated");
    } else {
      const { error } = await supabase.from("products").insert(payload);
      if (error) { toast.error("Failed to add"); return; }
      toast.success("Product added");
    }
    setShowForm(false); setEditing(null); reload();
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    await supabase.from("products").delete().eq("id", deleteId);
    setDeleteId(null); reload();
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
      {products.length === 0 && !showForm && <p className="py-12 text-center text-muted-foreground">No products yet.</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {products.map(p => (
          <div key={p.id} className="group flex flex-col rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-shadow hover:shadow-md">
            {p.image_url ? (
              <div className="aspect-video overflow-hidden bg-secondary">
                <img src={p.image_url} alt={p.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
            ) : (
              <div className="aspect-video flex items-center justify-center bg-secondary">
                <ImageIcon className="h-10 w-10 text-muted-foreground/30" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-semibold text-foreground line-clamp-1">{p.name}</h3>
              <p className="mt-1 flex-1 text-xs text-muted-foreground line-clamp-2">{p.description}</p>
              {p.reviews?.length > 0 && (
                <div className="mt-2 space-y-1 border-t border-border pt-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Reviews ({p.reviews.length})</p>
                  {p.reviews.slice(0, 2).map((r, i) => (
                    <div key={i} className="rounded-lg bg-secondary/50 p-1.5">
                      <div className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, j) => <Star key={j} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />)}</div>
                      <p className="text-[11px] text-muted-foreground italic">"{r.text}"</p>
                      <p className="text-[11px] font-semibold text-foreground">{r.name}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-primary">₹{p.price}</span>
                  {p.striked_price > 0 && p.striked_price > p.price && (
                    <span className="text-sm text-muted-foreground line-through">₹{p.striked_price}</span>
                  )}
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { setEditing(p); setShowForm(true); }} className="rounded-lg p-2 text-muted-foreground hover:bg-secondary transition-colors"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => setDeleteId(p.id)} className="rounded-lg p-2 text-destructive hover:bg-destructive/10 transition-colors"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete this product?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

/* ─── PROGRAMS VIEW ─── */
const ProgramsView = ({ programs, reload }: { programs: Program[]; reload: () => void }) => {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Program | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSave = async (p: Omit<Program, "id"> & { id?: string }) => {
    const payload = { title: p.title, price: p.price, striked_price: p.striked_price, image_url: p.image_url, description: p.description, duration: p.duration, reviews: p.reviews as any };
    if (p.id) {
      const { error } = await supabase.from("programs").update(payload).eq("id", p.id);
      if (error) { toast.error("Failed to update"); return; }
      toast.success("Program updated");
    } else {
      const { error } = await supabase.from("programs").insert(payload);
      if (error) { toast.error("Failed to add"); return; }
      toast.success("Program added");
    }
    setShowForm(false); setEditing(null); reload();
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    await supabase.from("programs").delete().eq("id", deleteId);
    setDeleteId(null); reload();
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
      {programs.length === 0 && !showForm && <p className="py-12 text-center text-muted-foreground">No programs yet.</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        {programs.map(p => (
          <div key={p.id} className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{p.title}</h3>
                {p.duration && <span className="mt-1 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{p.duration}</span>}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-primary whitespace-nowrap">₹{p.price}</span>
                {p.striked_price > 0 && p.striked_price > p.price && (
                  <span className="text-sm text-muted-foreground line-through whitespace-nowrap">₹{p.striked_price}</span>
                )}
              </div>
            </div>
            <p className="mt-3 flex-1 text-sm text-muted-foreground line-clamp-3">{p.description}</p>
            {p.reviews?.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-border pt-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Reviews ({p.reviews.length})</p>
                {p.reviews.slice(0, 2).map((r, i) => (
                  <div key={i} className="rounded-xl bg-secondary/50 p-2">
                    <div className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, j) => <Star key={j} className="h-3 w-3 fill-amber-400 text-amber-400" />)}</div>
                    <p className="mt-1 text-xs text-muted-foreground italic">"{r.text}"</p>
                    <p className="text-xs font-semibold text-foreground">{r.name}</p>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 flex gap-2">
              <button onClick={() => { setEditing(p); setShowForm(true); }} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-secondary transition-colors"><Pencil className="h-4 w-4" /> Edit</button>
              <button onClick={() => setDeleteId(p.id)} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"><Trash2 className="h-4 w-4" /> Delete</button>
            </div>
          </div>
        ))}
      </div>
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete this program?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

/* ─── TESTIMONIALS VIEW ─── */
const TestimonialsView = ({ testimonials, reload }: { testimonials: Testimonial[]; reload: () => void }) => {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSave = async (t: Omit<Testimonial, "id" | "created_at"> & { id?: string }) => {
    const payload = { name: t.name, text: t.text, rating: t.rating };
    if (t.id) {
      const { error } = await supabase.from("testimonials").update(payload).eq("id", t.id);
      if (error) { toast.error("Failed to update"); return; }
      toast.success("Testimonial updated");
    } else {
      const { error } = await supabase.from("testimonials").insert(payload);
      if (error) { toast.error("Failed to add"); return; }
      toast.success("Testimonial added");
    }
    setShowForm(false); setEditing(null); reload();
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    await supabase.from("testimonials").delete().eq("id", deleteId);
    setDeleteId(null); reload();
    toast.success("Testimonial deleted");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-2xl font-bold text-foreground">Testimonials</h2>
        {!showForm && (
          <button onClick={() => { setEditing(null); setShowForm(true); }}
            className="flex items-center gap-2 rounded-xl bg-hero-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.97] transition-transform">
            <Plus className="h-4 w-4" /> Add Testimonial
          </button>
        )}
      </div>
      {showForm && <TestimonialForm item={editing} onSave={handleSave} onCancel={() => { setShowForm(false); setEditing(null); }} />}
      {testimonials.length === 0 && !showForm && <p className="py-12 text-center text-muted-foreground">No testimonials yet.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map(t => (
          <div key={t.id} className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex gap-0.5">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
              {Array.from({ length: 5 - t.rating }).map((_, j) => (
                <Star key={j} className="h-4 w-4 text-muted-foreground/20" />
              ))}
            </div>
            <p className="mt-3 flex-1 text-sm text-muted-foreground italic leading-relaxed">"{t.text}"</p>
            <p className="mt-3 text-sm font-semibold text-foreground">{t.name}</p>
            <div className="mt-4 flex gap-2 border-t border-border pt-3">
              <button onClick={() => { setEditing(t); setShowForm(true); }} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-secondary transition-colors"><Pencil className="h-4 w-4" /> Edit</button>
              <button onClick={() => setDeleteId(t.id)} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"><Trash2 className="h-4 w-4" /> Delete</button>
            </div>
          </div>
        ))}
      </div>
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete this testimonial?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

/* ─── MAIN ADMIN PAGE ─── */
const AdminPage = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  const fetchData = useCallback(async () => {
    const [{ data: prods }, { data: progs }, { data: tests }] = await Promise.all([
      supabase.from("products").select("*").order("created_at"),
      supabase.from("programs").select("*").order("created_at"),
      supabase.from("testimonials").select("*").order("created_at", { ascending: false }),
    ]);
    setProducts((prods || []).map((p: any) => ({ ...p, reviews: Array.isArray(p.reviews) ? p.reviews : [] })) as Product[]);
    setPrograms((progs || []).map((p: any) => ({ ...p, reviews: Array.isArray(p.reviews) ? p.reviews : [] })) as Program[]);
    setTestimonials((tests || []) as Testimonial[]);
  }, []);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) fetchData();
  }, [user, fetchData]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    toast.success("Logged out");
  };

  if (loading) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <span className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user) return <LoginForm onLogin={setUser} />;

  return (
    <div className="flex min-h-screen">
      <Sidebar tab={tab} setTab={setTab} onLogout={handleLogout} open={sidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 p-4 sm:p-6 lg:p-8">
        <button onClick={() => setSidebarOpen(true)} className="mb-4 rounded-lg p-2 text-muted-foreground hover:bg-secondary md:hidden"><Menu className="h-5 w-5" /></button>
        {tab === "dashboard" && <DashboardView products={products} programs={programs} testimonials={testimonials} />}
        {tab === "products" && <ProductsView products={products} reload={fetchData} />}
        {tab === "programs" && <ProgramsView programs={programs} reload={fetchData} />}
        {tab === "testimonials" && <TestimonialsView testimonials={testimonials} reload={fetchData} />}
        {tab === "settings" && <ChangePasswordForm onClose={() => setTab("dashboard")} />}
      </div>
    </div>
  );
};

export default AdminPage;
