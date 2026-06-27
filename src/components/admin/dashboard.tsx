"use client";

import Link from "next/link";
import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import SiteLogo from "@/components/site-logo";
import { slugify } from "@/lib/slug";
import { BannerItem, BannerPlacement, NewsItem } from "@/lib/types";

type AdminTab = "news" | "ads" | "settings";

interface NewsForm {
  title: string;
  title_en: string;
  slug: string;
  short_desc: string;
  short_desc_en: string;
  content: string;
  content_en: string;
  category: string;
  city: string;
  image: string;
  author: string;
  status: "draft" | "published";
  is_breaking: boolean;
  is_featured: boolean;
}

interface BannerForm {
  title: string;
  image: string;
  link_url: string;
  placement: BannerPlacement;
  sort_order: number;
  is_active: boolean;
}

const initialForm: NewsForm = {
  title: "",
  title_en: "",
  slug: "",
  short_desc: "",
  short_desc_en: "",
  content: "",
  content_en: "",
  category: "",
  city: "",
  image: "",
  author: "OK Talk India",
  status: "published",
  is_breaking: false,
  is_featured: false,
};

const initialBannerForm: BannerForm = {
  title: "",
  image: "",
  link_url: "",
  placement: "top",
  sort_order: 1,
  is_active: true,
};

const PLACEMENT_OPTIONS: Array<{
  value: BannerPlacement;
  label: string;
  description: string;
  pages: string;
}> = [
  {
    value: "top",
    label: "Top Leaderboard",
    description: "Wide banner at the top of pages — first thing visitors see.",
    pages: "Homepage, district, category, search & article pages",
  },
  {
    value: "sidebar",
    label: "Sidebar Ads (Desktop)",
    description: "Sticky right column — up to 4 sponsored slots stacked vertically.",
    pages: "Homepage, district, category & search pages",
  },
  {
    value: "article_sidebar",
    label: "Article Sidebar",
    description: "Ads beside the full news story while readers read the article.",
    pages: "Single news / article pages only",
  },
];

const NAV_ITEMS: Array<{ id: AdminTab; label: string; hint: string }> = [
  { id: "news", label: "News", hint: "Create, edit & manage articles" },
  { id: "ads", label: "Sponsored Ads", hint: "Banners & ad placements" },
  { id: "settings", label: "Categories & Cities", hint: "Organize content taxonomy" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("news");
  const [items, setItems] = useState<NewsItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [banners, setBanners] = useState<BannerItem[]>([]);

  const [form, setForm] = useState<NewsForm>(initialForm);
  const [bannerForm, setBannerForm] = useState<BannerForm>(initialBannerForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingBannerId, setEditingBannerId] = useState<number | null>(null);
  const [showNewsForm, setShowNewsForm] = useState(false);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const newsMode = editingId ? "Edit" : "Create";

  async function load() {
    setLoading(true);
    setError(null);

    const [newsRes, catRes, cityRes, bannerRes] = await Promise.all([
      fetch(`/api/admin/news${search ? `?q=${encodeURIComponent(search)}` : ""}`),
      fetch("/api/admin/categories"),
      fetch("/api/admin/cities"),
      fetch("/api/admin/banners"),
    ]);

    if (newsRes.status === 401 || bannerRes.status === 401) {
      window.location.href = "/admin/login";
      return;
    }

    const [newsData, categoryData, cityData, bannerData] = await Promise.all([
      newsRes.json(),
      catRes.json(),
      cityRes.json(),
      bannerRes.json(),
    ]);

    if (!newsRes.ok) {
      setError(newsData.error || "Failed to load news");
      setLoading(false);
      return;
    }

    if (!bannerRes.ok) {
      setError(bannerData.error || "Failed to load banners");
      setLoading(false);
      return;
    }

    setItems(newsData);
    setCategories(categoryData.map((item: { name: string }) => item.name));
    setCities(cityData.map((item: { name: string }) => item.name));
    setBanners(bannerData);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => setSuccess(null), 4000);
    return () => clearTimeout(timer);
  }, [success]);

  function flash(message: string) {
    setSuccess(message);
    setError(null);
  }

  async function saveNews(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const payload = {
      ...form,
      slug: form.slug || slugify(form.title),
      publish_date: new Date().toISOString(),
    };

    const res = await fetch(editingId ? `/api/admin/news/${editingId}` : "/api/admin/news", {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Save failed");
      return;
    }

    const wasEditing = Boolean(editingId);

    setForm(initialForm);
    setEditingId(null);
    setShowNewsForm(false);
    flash(wasEditing ? "News article updated." : "News article published.");
    await load();
  }

  async function remove(id: number) {
    if (!window.confirm("Delete this news article?")) return;
    const res = await fetch(`/api/admin/news/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Delete failed");
      return;
    }
    flash("News article deleted.");
    await load();
  }

  function startCreateNews() {
    setEditingId(null);
    setForm(initialForm);
    setShowNewsForm(true);
    setActiveTab("news");
  }

  function onEdit(item: NewsItem) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      title_en: item.title_en || "",
      slug: item.slug,
      short_desc: item.short_desc,
      short_desc_en: item.short_desc_en || "",
      content: item.content,
      content_en: item.content_en || "",
      category: item.category,
      city: item.city,
      image: item.image || "",
      author: item.author,
      status: item.status,
      is_breaking: item.is_breaking,
      is_featured: item.is_featured,
    });
    setShowNewsForm(true);
    setActiveTab("news");
  }

  function cancelNewsForm() {
    setEditingId(null);
    setForm(initialForm);
    setShowNewsForm(false);
  }

  async function addCategory(name: string) {
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (res.ok) {
      flash(`Category "${name}" added.`);
      await load();
    } else {
      const data = await res.json();
      setError(data.error || "Failed to add category");
    }
  }

  async function addCity(name: string) {
    const res = await fetch("/api/admin/cities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (res.ok) {
      flash(`City "${name}" added.`);
      await load();
    } else {
      const data = await res.json();
      setError(data.error || "Failed to add city");
    }
  }

  async function uploadImage(file: File, target: "news" | "banner") {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Upload failed");
      return;
    }

    if (target === "news") {
      setForm((prev) => ({ ...prev, image: data.imageUrl }));
    } else {
      setBannerForm((prev) => ({ ...prev, image: data.imageUrl }));
    }
    flash("Image uploaded.");
  }

  function onBannerEdit(item: BannerItem) {
    setEditingBannerId(item.id);
    setBannerForm({
      title: item.title,
      image: item.image,
      link_url: item.link_url || "",
      placement: item.placement,
      sort_order: item.sort_order,
      is_active: item.is_active,
    });
    setActiveTab("ads");
  }

  async function saveBanner(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const res = await fetch(
      editingBannerId ? `/api/admin/banners/${editingBannerId}` : "/api/admin/banners",
      {
        method: editingBannerId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bannerForm),
      },
    );

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Banner save failed");
      return;
    }

    setBannerForm(initialBannerForm);
    setEditingBannerId(null);
    flash(editingBannerId ? "Sponsored ad updated." : "Sponsored ad created.");
    await load();
  }

  async function removeBanner(id: number) {
    if (!window.confirm("Delete this sponsored ad?")) return;
    const res = await fetch(`/api/admin/banners/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Banner delete failed");
      return;
    }
    flash("Sponsored ad deleted.");
    await load();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  const stats = useMemo(
    () => ({
      news: items.length,
      published: items.filter((item) => item.status === "published").length,
      banners: banners.filter((item) => item.is_active).length,
    }),
    [items, banners],
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <SiteLogo imageClassName="h-9 w-auto max-w-[160px] object-contain" />
            <div>
              <h1 className="text-xl font-black text-gray-900 sm:text-2xl">Admin Dashboard</h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/" target="_blank" className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
              View Site
            </Link>
            <button type="button" onClick={logout} className="rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white hover:bg-gray-800">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-3 lg:sticky lg:top-6 lg:self-start">
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`rounded-xl border px-3 py-3 text-left transition ${
                  activeTab === item.id
                    ? "border-red-300 bg-red-50 shadow-sm"
                    : "border-gray-200 bg-white hover:border-red-200"
                }`}
              >
                <span className="block text-sm font-bold text-gray-900">{item.label}</span>
                <span className="mt-0.5 hidden text-xs text-gray-500 lg:block">{item.hint}</span>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm">
            <p className="font-bold text-gray-900">Quick stats</p>
            <ul className="mt-2 space-y-1 text-gray-600">
              <li>{stats.news} total articles</li>
              <li>{stats.published} published</li>
              <li>{stats.banners} active ads</li>
            </ul>
          </div>
        </aside>

        <main className="min-w-0 space-y-4">
          {error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</div>
          ) : null}
          {success ? (
            <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">{success}</div>
          ) : null}

          {activeTab === "news" ? (
            <NewsPanel
              items={items}
              categories={categories}
              cities={cities}
              form={form}
              setForm={setForm}
              search={search}
              setSearch={setSearch}
              onSearch={load}
              loading={loading}
              showForm={showNewsForm}
              newsMode={newsMode}
              onCreate={startCreateNews}
              onEdit={onEdit}
              onDelete={remove}
              onSave={saveNews}
              onCancel={cancelNewsForm}
              onUpload={(file) => uploadImage(file, "news")}
            />
          ) : null}

          {activeTab === "ads" ? (
            <AdsPanel
              banners={banners}
              bannerForm={bannerForm}
              setBannerForm={setBannerForm}
              editingBannerId={editingBannerId}
              onSave={saveBanner}
              onEdit={onBannerEdit}
              onDelete={removeBanner}
              onCancel={() => {
                setEditingBannerId(null);
                setBannerForm(initialBannerForm);
              }}
              onUpload={(file) => uploadImage(file, "banner")}
            />
          ) : null}

          {activeTab === "settings" ? (
            <SettingsPanel categories={categories} cities={cities} onAddCategory={addCategory} onAddCity={addCity} />
          ) : null}
        </main>
      </div>
    </div>
  );
}

function NewsPanel({
  items,
  categories,
  cities,
  form,
  setForm,
  search,
  setSearch,
  onSearch,
  loading,
  showForm,
  newsMode,
  onCreate,
  onEdit,
  onDelete,
  onSave,
  onCancel,
  onUpload,
}: {
  items: NewsItem[];
  categories: string[];
  cities: string[];
  form: NewsForm;
  setForm: React.Dispatch<React.SetStateAction<NewsForm>>;
  search: string;
  setSearch: (value: string) => void;
  onSearch: () => void;
  loading: boolean;
  showForm: boolean;
  newsMode: string;
  onCreate: () => void;
  onEdit: (item: NewsItem) => void;
  onDelete: (id: number) => void;
  onSave: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  onUpload: (file: File) => void;
}) {
  if (showForm) {
    return (
      <Panel title={`${newsMode} News Article`} subtitle="Fill in Hindi content first. English fields are optional for bilingual readers.">
        <form className="space-y-6" onSubmit={onSave}>
          <FormSection title="Headline" description="Main title shown on homepage and article page.">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Title (Hindi)" required>
                <input className={inputClass} value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} required />
              </Field>
              <Field label="Title (English)">
                <input className={inputClass} value={form.title_en} onChange={(e) => setForm((p) => ({ ...p, title_en: e.target.value }))} />
              </Field>
              <Field label="URL slug" hint="Auto-generated from title if left empty.">
                <input className={inputClass} value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))} placeholder="auto-from-title" />
              </Field>
              <Field label="Author" required>
                <input className={inputClass} value={form.author} onChange={(e) => setForm((p) => ({ ...p, author: e.target.value }))} required />
              </Field>
            </div>
          </FormSection>

          <FormSection title="Summary" description="Short text shown on cards and search results.">
            <div className="grid gap-4">
              <Field label="Short description (Hindi)" required>
                <textarea className={textareaClass} rows={3} value={form.short_desc} onChange={(e) => setForm((p) => ({ ...p, short_desc: e.target.value }))} required />
              </Field>
              <Field label="Short description (English)">
                <textarea className={textareaClass} rows={3} value={form.short_desc_en} onChange={(e) => setForm((p) => ({ ...p, short_desc_en: e.target.value }))} />
              </Field>
            </div>
          </FormSection>

          <FormSection title="Full story" description="HTML allowed — use &lt;p&gt;, &lt;strong&gt;, &lt;img&gt; tags.">
            <div className="grid gap-4">
              <Field label="Content (Hindi)" required>
                <textarea className={textareaClass} rows={10} value={form.content} onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))} required />
              </Field>
              <Field label="Content (English)">
                <textarea className={textareaClass} rows={10} value={form.content_en} onChange={(e) => setForm((p) => ({ ...p, content_en: e.target.value }))} />
              </Field>
            </div>
          </FormSection>

          <FormSection title="Classification" description="Category and city determine where the story appears on the site.">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Category" required>
                <select className={inputClass} value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} required>
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="City / District" required>
                <select className={inputClass} value={form.city} onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))} required>
                  <option value="">Select city</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Status">
                <select className={inputClass} value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as NewsForm["status"] }))}>
                  <option value="published">Published — visible on site</option>
                  <option value="draft">Draft — hidden from public</option>
                </select>
              </Field>
            </div>
            <div className="mt-4 flex flex-wrap gap-4">
              <Toggle label="Breaking news" checked={form.is_breaking} onChange={(checked) => setForm((p) => ({ ...p, is_breaking: checked }))} hint="Shows in breaking slider" />
              <Toggle label="Featured story" checked={form.is_featured} onChange={(checked) => setForm((p) => ({ ...p, is_featured: checked }))} hint="Shows in hero section" />
            </div>
          </FormSection>

          <FormSection title="Cover image" description="Upload or paste an image URL for the article thumbnail.">
            <Field label="Image URL">
              <input className={inputClass} value={form.image} onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))} placeholder="https://..." />
            </Field>
            <div className="mt-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100">
                Upload image
                <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])} />
              </label>
            </div>
            {form.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={form.image} alt="Preview" className="mt-3 h-40 rounded-lg border object-cover" />
            ) : null}
          </FormSection>

          <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-4">
            <button type="submit" className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700">
              {newsMode} Article
            </button>
            <button type="button" onClick={onCancel} className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
              Cancel
            </button>
          </div>
        </form>
      </Panel>
    );
  }

  return (
    <Panel
      title="All News Articles"
      subtitle="Manage published and draft stories. Click edit to update any article."
      action={
        <button type="button" onClick={onCreate} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700">
          + New Article
        </button>
      }
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <input
          className={`${inputClass} max-w-md flex-1`}
          placeholder="Search by title, city or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
        />
        <button type="button" onClick={onSearch} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:bg-gray-50">
          Search
        </button>
      </div>

      {loading ? (
        <p className="py-8 text-center text-sm text-gray-500">Loading articles...</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 py-12 text-center">
          <p className="font-semibold text-gray-700">No news articles yet</p>
          <button type="button" onClick={onCreate} className="mt-3 text-sm font-bold text-red-600 hover:underline">
            Create your first article
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-gray-50 text-left text-xs font-bold uppercase tracking-wide text-gray-500">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Category</th>
                <th className="p-3">City</th>
                <th className="p-3">Status</th>
                <th className="p-3">Flags</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-t border-gray-100 hover:bg-gray-50/80">
                  <td className="max-w-xs p-3 font-semibold text-gray-900">{item.title}</td>
                  <td className="p-3 text-gray-600">{item.category}</td>
                  <td className="p-3 text-gray-600">{item.city}</td>
                  <td className="p-3">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      {item.is_breaking ? <Tag label="Breaking" /> : null}
                      {item.is_featured ? <Tag label="Featured" /> : null}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button type="button" className="rounded-lg border border-gray-300 px-2.5 py-1 text-xs font-semibold hover:bg-white" onClick={() => onEdit(item)}>
                        Edit
                      </button>
                      <button type="button" className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700" onClick={() => onDelete(item.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

function AdsPanel({
  banners,
  bannerForm,
  setBannerForm,
  editingBannerId,
  onSave,
  onEdit,
  onDelete,
  onCancel,
  onUpload,
}: {
  banners: BannerItem[];
  bannerForm: BannerForm;
  setBannerForm: React.Dispatch<React.SetStateAction<BannerForm>>;
  editingBannerId: number | null;
  onSave: (event: FormEvent<HTMLFormElement>) => void;
  onEdit: (item: BannerItem) => void;
  onDelete: (id: number) => void;
  onCancel: () => void;
  onUpload: (file: File) => void;
}) {
  const mode = editingBannerId ? "Update" : "Create";

  return (
    <div className="space-y-4">
      <Panel title={`${mode} Sponsored Ad`} subtitle="Choose where the ad appears on the website, then upload banner image.">
        <form className="space-y-5" onSubmit={onSave}>
          <FormSection title="Where should this ad show?" description="Pick one placement — each controls a different area on the site.">
            <div className="grid gap-3 md:grid-cols-3">
              {PLACEMENT_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-xl border p-4 transition ${
                    bannerForm.placement === option.value
                      ? "border-red-400 bg-red-50 ring-2 ring-red-200"
                      : "border-gray-200 bg-white hover:border-red-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="placement"
                    className="sr-only"
                    checked={bannerForm.placement === option.value}
                    onChange={() => setBannerForm((p) => ({ ...p, placement: option.value }))}
                  />
                  <span className="block text-sm font-bold text-gray-900">{option.label}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-gray-600">{option.description}</span>
                  <span className="mt-2 block text-[11px] font-semibold text-red-700">{option.pages}</span>
                </label>
              ))}
            </div>
          </FormSection>

          <FormSection title="Ad details">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Ad title (internal name)" required>
                <input className={inputClass} value={bannerForm.title} onChange={(e) => setBannerForm((p) => ({ ...p, title: e.target.value }))} required />
              </Field>
              <Field label="Display order" hint="Lower number shows first within same placement.">
                <input className={inputClass} type="number" min={0} value={bannerForm.sort_order} onChange={(e) => setBannerForm((p) => ({ ...p, sort_order: Number(e.target.value) || 0 }))} />
              </Field>
              <Field label="Banner image URL" required>
                <input className={inputClass} value={bannerForm.image} onChange={(e) => setBannerForm((p) => ({ ...p, image: e.target.value }))} required />
              </Field>
              <Field label="Click link (optional)" hint="Where users go when they click the ad.">
                <input className={inputClass} value={bannerForm.link_url} onChange={(e) => setBannerForm((p) => ({ ...p, link_url: e.target.value }))} placeholder="https://..." />
              </Field>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100">
                Upload banner
                <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])} />
              </label>
              <Toggle label="Active on site" checked={bannerForm.is_active} onChange={(checked) => setBannerForm((p) => ({ ...p, is_active: checked }))} />
            </div>
            {bannerForm.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={bannerForm.image} alt="Banner preview" className="mt-3 h-28 w-full max-w-lg rounded-lg border object-cover" />
            ) : null}
          </FormSection>

          <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-4">
            <button type="submit" className="rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-800">
              {mode} Ad
            </button>
            {editingBannerId ? (
              <button type="button" onClick={onCancel} className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      </Panel>

      <Panel title="Active & saved ads" subtitle="All sponsored banners currently in the system.">
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-gray-50 text-left text-xs font-bold uppercase tracking-wide text-gray-500">
              <tr>
                <th className="p-3">Preview</th>
                <th className="p-3">Title</th>
                <th className="p-3">Placement</th>
                <th className="p-3">Order</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {banners.map((banner) => (
                <tr key={banner.id} className="border-t border-gray-100 hover:bg-gray-50/80">
                  <td className="p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={banner.image} alt={banner.title} className="h-12 w-20 rounded object-cover" />
                  </td>
                  <td className="p-3 font-semibold text-gray-900">{banner.title}</td>
                  <td className="p-3">
                    <PlacementBadge placement={banner.placement} />
                  </td>
                  <td className="p-3 text-gray-600">{banner.sort_order}</td>
                  <td className="p-3">
                    <StatusBadge status={banner.is_active ? "published" : "draft"} activeLabel="active" inactiveLabel="inactive" />
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button type="button" className="rounded-lg border border-gray-300 px-2.5 py-1 text-xs font-semibold hover:bg-white" onClick={() => onEdit(banner)}>
                        Edit
                      </button>
                      <button type="button" className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700" onClick={() => onDelete(banner.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

function SettingsPanel({
  categories,
  cities,
  onAddCategory,
  onAddCity,
}: {
  categories: string[];
  cities: string[];
  onAddCategory: (name: string) => Promise<void>;
  onAddCity: (name: string) => Promise<void>;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <TaxonomyCard title="Categories" hint="Used in news form dropdown and category pages." items={categories} onAdd={onAddCategory} placeholder="e.g. ताजा खबरें" />
      <TaxonomyCard title="Cities / Districts" hint="Used to tag news by location and district pages." items={cities} onAdd={onAddCity} placeholder="e.g. सिद्धार्थनगर" />
    </div>
  );
}

function TaxonomyCard({
  title,
  hint,
  items,
  onAdd,
  placeholder,
}: {
  title: string;
  hint: string;
  items: string[];
  onAdd: (value: string) => Promise<void>;
  placeholder: string;
}) {
  const [value, setValue] = useState("");

  return (
    <Panel title={title} subtitle={hint}>
      <div className="flex gap-2">
        <input className={`${inputClass} flex-1`} value={value} onChange={(e) => setValue(e.target.value)} placeholder={placeholder} />
        <button
          type="button"
          className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-bold text-white hover:bg-gray-800"
          onClick={async () => {
            if (!value.trim()) return;
            await onAdd(value.trim());
            setValue("");
          }}
        >
          Add
        </button>
      </div>
      <div className="mt-4 flex max-h-64 flex-wrap gap-2 overflow-y-auto">
        {items.map((item) => (
          <span key={item} className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-700">
            {item}
          </span>
        ))}
      </div>
    </Panel>
  );
}

function Panel({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-lg font-black text-gray-900 sm:text-xl">{title}</h2>
          {subtitle ? <p className="mt-1 text-sm text-gray-500">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function FormSection({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-gray-50/60 p-4">
      <h3 className="text-sm font-bold text-gray-900">{title}</h3>
      {description ? <p className="mt-0.5 text-xs text-gray-500">{description}</p> : null}
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Field({ label, hint, required, children }: { label: string; hint?: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gray-600">
        {label}
        {required ? <span className="text-red-600"> *</span> : null}
      </span>
      {hint ? <span className="mb-1.5 block text-xs text-gray-500">{hint}</span> : null}
      {children}
    </label>
  );
}

function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2">
      <input type="checkbox" className="mt-0.5" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>
        <span className="block text-sm font-semibold text-gray-900">{label}</span>
        {hint ? <span className="block text-xs text-gray-500">{hint}</span> : null}
      </span>
    </label>
  );
}

function StatusBadge({
  status,
  activeLabel,
  inactiveLabel,
}: {
  status: string;
  activeLabel?: string;
  inactiveLabel?: string;
}) {
  const isActive = status === "published" || status === "active";
  const label = isActive ? activeLabel || status : inactiveLabel || status;

  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
      {label}
    </span>
  );
}

function Tag({ label }: { label: string }) {
  return <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold uppercase text-red-700">{label}</span>;
}

function PlacementBadge({ placement }: { placement: BannerPlacement }) {
  const option = PLACEMENT_OPTIONS.find((item) => item.value === placement);
  return (
    <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
      {option?.label || placement}
    </span>
  );
}

const inputClass = "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100";
const textareaClass = `${inputClass} resize-y min-h-[80px]`;
