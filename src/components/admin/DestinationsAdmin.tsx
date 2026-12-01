"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Upload,
  Check,
  Trash2,
  MapPin,
  Eye,
  AlertCircle,
  X,
  CheckCircle2,
  Pencil,
  RotateCcw,
  Globe2,
  Sparkles,
} from "lucide-react";
import { Destination } from "@/data/destinations";
import { broadcastExpressSync } from "@/lib/express-sync";

const PRESET_CATEGORY_LABELS = [
  "Domestic • Resorts",
  "Domestic • Highlands",
  "Domestic • Backwaters",
  "Domestic • Meadows",
  "Domestic • Beach Stays",
  "Domestic • Nature Stays",
  "International • Escapes",
  "International • Islands",
  "International • City & Culture",
];

const PRESET_PHOTOS = [
  {
    name: "Munnar Tea Highlands",
    url: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1920&q=85",
  },
  {
    name: "Wayanad Rainforest Retreat",
    url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=85",
  },
  {
    name: "Alleppey Backwaters",
    url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=85",
  },
  {
    name: "Coastal Pool Villa",
    url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=85",
  },
  {
    name: "Maldives Overwater Lagoon",
    url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1920&q=85",
  },
  {
    name: "Bali Tropical Sanctuary",
    url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1920&q=85",
  },
  {
    name: "Mountain Peaks & Lakes",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=85",
  },
];

export default function DestinationsAdmin({
  onCountChange,
}: {
  onCountChange?: (count: number) => void;
}) {
  const [activeTab, setActiveTab] = useState<"add" | "list">("list");
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingDestId, setEditingDestId] = useState<string | null>(null);

  // FORM STATE
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [country, setCountry] = useState("Kerala, India");
  const [categoryLabel, setCategoryLabel] = useState("Domestic • Resorts");
  const [tagline, setTagline] = useState("");
  const [recommendedDuration, setRecommendedDuration] = useState("3 to 4 Days");
  const [bestTimeToVisit, setBestTimeToVisit] = useState("September to May");
  const [weatherOverview, setWeatherOverview] = useState("Pleasant tropical / mountain climate ideal for relaxed holidays.");
  const [shortDescription, setShortDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [editorialQuote, setEditorialQuote] = useState("");
  const [heroImage, setHeroImage] = useState(PRESET_PHOTOS[0].url);
  const [gallery, setGallery] = useState<string[]>([PRESET_PHOTOS[0].url]);
  const [highlights, setHighlights] = useState<string[]>([
    "Verified luxury pool villas and scenic boutique stays",
    "Curated private sightseeing with experienced chauffeurs",
  ]);
  const [highlightInput, setHighlightInput] = useState("");
  const [idealForInput, setIdealForInput] = useState("Couples, Families, Luxury Travelers");
  const [featured, setFeatured] = useState(true);

  const [imageSelectorMode, setImageSelectorMode] = useState<"preset" | "upload" | "url">("preset");
  const [customUrlInput, setCustomUrlInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchDestinations = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/destinations", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setDestinations(data);
        onCountChange?.(Array.isArray(data) ? data.length : 0);
      }
    } catch (err) {
      console.error("Failed to fetch destinations:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  const showNotification = (type: "success" | "error", message: string) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  const resetForm = () => {
    setEditingDestId(null);
    setName("");
    setSlug("");
    setCountry("Kerala, India");
    setCategoryLabel("Domestic • Resorts");
    setTagline("");
    setRecommendedDuration("3 to 4 Days");
    setBestTimeToVisit("September to May");
    setWeatherOverview("Pleasant seasonal climate ideal for sightseeing and relaxation.");
    setShortDescription("");
    setLongDescription("");
    setEditorialQuote("");
    setHeroImage(PRESET_PHOTOS[0].url);
    setGallery([PRESET_PHOTOS[0].url]);
    setHighlights([
      "Verified luxury pool villas and scenic boutique stays",
      "Curated private sightseeing with experienced chauffeurs",
    ]);
    setHighlightInput("");
    setIdealForInput("Couples, Families, Luxury Travelers");
    setFeatured(true);
    setCustomUrlInput("");
  };

  const handleStartEdit = (dest: Destination) => {
    setEditingDestId(dest.id);
    setName(dest.name || "");
    setSlug(dest.slug || "");
    setCountry(dest.country || "Kerala, India");
    setCategoryLabel(dest.categoryLabel || "Domestic • Resorts");
    setTagline(dest.tagline || "");
    setRecommendedDuration(dest.recommendedDuration || "3 to 4 Days");
    setBestTimeToVisit(dest.bestTimeToVisit || "September to May");
    setWeatherOverview(dest.weatherOverview || "");
    setShortDescription(dest.shortDescription || "");
    setLongDescription(dest.longDescription || "");
    setEditorialQuote(dest.editorialQuote || "");
    setHeroImage(dest.heroImage || PRESET_PHOTOS[0].url);
    setGallery(dest.gallery && dest.gallery.length > 0 ? dest.gallery : [dest.heroImage || PRESET_PHOTOS[0].url]);
    setHighlights(dest.highlights || []);
    setIdealForInput((dest.idealFor || []).join(", "));
    setFeatured(dest.featured !== false);

    setActiveTab("add");
    window.scrollTo({ top: 0, behavior: "smooth" });
    showNotification("success", `Editing "${dest.name}". Make your changes below.`);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: "hero" | "gallery") => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      if (target === "hero") {
        setHeroImage(data.url);
        if (!gallery.includes(data.url)) {
          setGallery((prev) => [data.url, ...prev]);
        }
      } else {
        setGallery((prev) => [...prev, data.url]);
      }
      showNotification("success", "Image uploaded successfully!");
    } catch (err: any) {
      showNotification("error", err.message || "Upload failed");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showNotification("error", "Please enter a destination name");
      return;
    }

    try {
      setIsSubmitting(true);
      const payload: Partial<Destination> = {
        name: name.trim(),
        slug: slug.trim() || undefined,
        country: country.trim() || "India",
        categoryLabel: categoryLabel.trim() || "Domestic • Resorts",
        featured,
        tagline: tagline.trim() || `Curated luxury stays & journeys in ${name.trim()}`,
        recommendedDuration: recommendedDuration.trim() || "3 to 4 Days",
        bestTimeToVisit: bestTimeToVisit.trim() || "September to May",
        weatherOverview: weatherOverview.trim() || "Pleasant seasonal weather.",
        shortDescription:
          shortDescription.trim() ||
          `Explore verified resorts, private pool villas, and curated travel experiences in ${name.trim()}.`,
        longDescription:
          longDescription.trim() ||
          shortDescription.trim() ||
          `Discover handpicked stays and bespoke itineraries in ${name.trim()} curated by Planet Root Travels.`,
        editorialQuote:
          editorialQuote.trim() ||
          `“Unforgettable landscapes and thoughtfully curated hospitality in ${name.trim()}.”`,
        heroImage,
        secondaryImage: gallery[1] || heroImage,
        gallery: gallery.length > 0 ? gallery : [heroImage],
        ctaText: `Explore ${name.trim()} Stays`,
        highlights: highlights.filter((h) => h.trim().length > 0),
        idealFor: idealForInput
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };

      const res = await fetch("/api/destinations", {
        method: editingDestId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingDestId ? { id: editingDestId, ...payload } : payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save destination");

      broadcastExpressSync("destinations");
      showNotification(
        "success",
        editingDestId
          ? `Destination "${name}" updated & synced live!`
          : `Destination "${name}" published & synced live!`
      );

      resetForm();
      await fetchDestinations();
      setActiveTab("list");
    } catch (err: any) {
      showNotification("error", err.message || "Failed to save destination");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteDestination = async (id: string, destName: string) => {
    if (!window.confirm(`Are you sure you want to delete "${destName}"? This will remove it from Popular Destinations immediately.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/destinations?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete destination");

      broadcastExpressSync("destinations");
      showNotification("success", `Destination "${destName}" deleted & synced.`);
      if (editingDestId === id) resetForm();
      await fetchDestinations();
    } catch (err: any) {
      showNotification("error", err.message || "Failed to delete destination");
    }
  };

  const filteredDestinations = destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (d.country || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (d.categoryLabel || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {notification && (
        <div
          className={`fixed top-24 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl border text-sm font-medium transition-all ${
            notification.type === "success"
              ? "bg-stone-900 text-white border-stone-700"
              : "bg-red-950 text-red-200 border-red-500/40"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          )}
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)} className="ml-2 text-stone-400 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Sub-Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-stone-200 shadow-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (editingDestId) resetForm();
              setActiveTab("add");
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "add"
                ? "bg-stone-900 text-white shadow-sm"
                : "text-stone-600 hover:text-black hover:bg-stone-100"
            }`}
          >
            {editingDestId ? <Pencil className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{editingDestId ? "Edit Destination" : "Add New Destination"}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("list")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "list"
                ? "bg-stone-900 text-white shadow-sm"
                : "text-stone-600 hover:text-black hover:bg-stone-100"
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            <span>All Destinations ({destinations.length})</span>
          </button>
        </div>

        <Link
          href="/destinations"
          target="_blank"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0e3826] hover:underline"
        >
          <span>View Public Destinations Page</span>
          <Eye className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* ADD / EDIT FORM */}
      {activeTab === "add" && (
        <form onSubmit={handleSubmit} className="space-y-6">
          {editingDestId && (
            <div className="flex items-center justify-between p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-900">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-800">
                  <Pencil className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                    Editing Destination
                  </p>
                  <p className="text-sm font-bold text-stone-900">
                    Updating: <span className="underline">{name}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Cancel Edit</span>
              </button>
            </div>
          )}

          {/* Card 1: Core Details */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-4 border-b border-stone-100">
              <div className="w-8 h-8 rounded-full bg-[#0e3826]/10 flex items-center justify-center text-[#0e3826]">
                <Globe2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#181d1a]">1. Destination Details</h2>
                <p className="text-xs text-stone-500">Name, region label, tagline and display visibility</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Destination Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Bali, Munnar, Maldives"
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#0e3826] outline-hidden text-sm text-[#181d1a] bg-stone-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Region / Country
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. Kerala, India or Indonesia"
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#0e3826] outline-hidden text-sm text-[#181d1a] bg-stone-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Homepage Card Tag Label
                </label>
                <select
                  value={PRESET_CATEGORY_LABELS.includes(categoryLabel) ? categoryLabel : "custom"}
                  onChange={(e) => {
                    if (e.target.value !== "custom") setCategoryLabel(e.target.value);
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#0e3826] outline-hidden text-sm text-[#181d1a] bg-stone-50/50"
                >
                  {PRESET_CATEGORY_LABELS.map((lbl) => (
                    <option key={lbl} value={lbl}>
                      {lbl}
                    </option>
                  ))}
                  <option value="custom">Custom Label Below...</option>
                </select>
                <input
                  type="text"
                  value={categoryLabel}
                  onChange={(e) => setCategoryLabel(e.target.value)}
                  placeholder="e.g. International • Islands"
                  className="mt-2 w-full px-4 py-2 rounded-lg border border-stone-200 text-xs text-[#181d1a]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Recommended Duration
                </label>
                <input
                  type="text"
                  value={recommendedDuration}
                  onChange={(e) => setRecommendedDuration(e.target.value)}
                  placeholder="e.g. 3 to 5 Days"
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#0e3826] outline-hidden text-sm text-[#181d1a] bg-stone-50/50"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Editorial Tagline
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Overwater Sanctuary Villas & Turquoise Lagoons"
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#0e3826] outline-hidden text-sm text-[#181d1a] bg-stone-50/50"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="inline-flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 text-[#0e3826] rounded border-stone-300"
                  />
                  <span className="text-sm font-medium text-stone-800">
                    Show in Homepage Popular Destinations Carousel
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Card 2: Photography */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-4 border-b border-stone-100">
              <div className="w-8 h-8 rounded-full bg-[#0e3826]/10 flex items-center justify-center text-[#0e3826]">
                <Upload className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#181d1a]">2. Destination Photo</h2>
                <p className="text-xs text-stone-500">Upload your photo or pick a high-res landscape preset</p>
              </div>
            </div>

            <div className="relative aspect-16/9 max-h-64 w-full rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
              {heroImage && (
                <Image src={heroImage} alt="Destination preview" fill className="object-cover" />
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {(["preset", "upload", "url"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setImageSelectorMode(mode)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                    imageSelectorMode === mode
                      ? "bg-[#040d1a] text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  {mode === "preset" ? "Curated Presets" : mode === "upload" ? "Upload Image" : "Paste Image URL"}
                </button>
              ))}
            </div>

            {imageSelectorMode === "preset" && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PRESET_PHOTOS.map((preset) => (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() => setHeroImage(preset.url)}
                    className={`relative aspect-4/3 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      heroImage === preset.url ? "border-[#040d1a] ring-2 ring-[#040d1a]/20" : "border-transparent"
                    }`}
                  >
                    <Image src={preset.url} alt={preset.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/35 flex items-end p-2">
                      <span className="text-[10px] font-medium text-white truncate">{preset.name}</span>
                    </div>
                    {heroImage === preset.url && (
                      <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {imageSelectorMode === "upload" && (
              <div className="flex items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, "hero")}
                  className="text-xs text-stone-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#040d1a] file:text-white cursor-pointer"
                />
                {isUploading && <span className="text-xs text-stone-500">Uploading...</span>}
              </div>
            )}

            {imageSelectorMode === "url" && (
              <div className="flex gap-2">
                <input
                  type="url"
                  value={customUrlInput}
                  onChange={(e) => setCustomUrlInput(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 px-4 py-2 rounded-lg border border-stone-200 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (customUrlInput.trim()) {
                      setHeroImage(customUrlInput.trim());
                      setCustomUrlInput("");
                    }
                  }}
                  className="px-4 py-2 rounded-lg bg-[#040d1a] text-white text-xs font-semibold cursor-pointer"
                >
                  Apply URL
                </button>
              </div>
            )}
          </div>

          {/* Card 3: Narrative & Highlights */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-4 border-b border-stone-100">
              <div className="w-8 h-8 rounded-full bg-[#0e3826]/10 flex items-center justify-center text-[#0e3826]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#181d1a]">3. Editorial Narrative &amp; Highlights</h2>
                <p className="text-xs text-stone-500">Descriptions, travel season, and signature experiences</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Best Time to Visit
                </label>
                <input
                  type="text"
                  value={bestTimeToVisit}
                  onChange={(e) => setBestTimeToVisit(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-200 text-sm text-[#181d1a] bg-stone-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Ideal For (comma-separated)
                </label>
                <input
                  type="text"
                  value={idealForInput}
                  onChange={(e) => setIdealForInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-200 text-sm text-[#181d1a] bg-stone-50/50"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Short Summary Description
                </label>
                <textarea
                  rows={2}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Concise luxury summary shown on destinations directory..."
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-200 text-sm text-[#181d1a] bg-stone-50/50"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                  Full Destination Overview
                </label>
                <textarea
                  rows={3}
                  value={longDescription}
                  onChange={(e) => setLongDescription(e.target.value)}
                  placeholder="Detailed overview shown on destination detail page..."
                  className="w-full px-4 py-2.5 rounded-lg border border-stone-200 text-sm text-[#181d1a] bg-stone-50/50"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                  Signature Highlights
                </label>
                <div className="space-y-2 mb-3">
                  {highlights.map((h, i) => (
                    <div key={i} className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs">
                      <span>{h}</span>
                      <button
                        type="button"
                        onClick={() => setHighlights(highlights.filter((_, idx) => idx !== i))}
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={highlightInput}
                    onChange={(e) => setHighlightInput(e.target.value)}
                    placeholder="Add highlight..."
                    className="flex-1 px-3 py-2 rounded-lg border border-stone-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (highlightInput.trim()) {
                        setHighlights([...highlights, highlightInput.trim()]);
                        setHighlightInput("");
                      }
                    }}
                    className="px-4 py-2 rounded-lg bg-stone-900 text-white text-xs font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-white rounded-2xl border border-stone-200/80 shadow-md">
            <div>
              <p className="text-sm font-semibold text-[#181d1a]">
                {editingDestId ? `Save updates to "${name}"?` : "Ready to publish destination?"}
              </p>
              <p className="text-xs text-stone-500">
                Express Sync updates homepage Popular Destinations and /destinations immediately.
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              {editingDestId && (
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setActiveTab("list");
                  }}
                  className="px-5 py-3 rounded-full border border-stone-300 text-stone-700 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-stone-900 text-white hover:bg-black text-xs font-semibold uppercase tracking-wider transition-all shadow-md cursor-pointer disabled:opacity-60"
              >
                {editingDestId ? <Pencil className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>
                  {isSubmitting
                    ? "Syncing..."
                    : editingDestId
                    ? "Save & Sync Destination"
                    : "Publish Destination"}
                </span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* LIST VIEW */}
      {activeTab === "list" && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
            <div>
              <h2 className="text-lg font-semibold text-[#181d1a]">
                Active Destinations ({destinations.length})
              </h2>
              <p className="text-xs text-stone-500">
                Edit or remove live destinations synced with Popular Destinations &amp; directory.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                resetForm();
                setActiveTab("add");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-semibold uppercase tracking-wider hover:bg-black cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Destination</span>
            </button>
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search destinations by name, region, or tag..."
            className="px-4 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50/70 focus:outline-hidden focus:border-[#072016] w-full max-w-md"
          />

          {isLoading ? (
            <div className="py-16 text-center text-sm text-stone-500">Loading destinations...</div>
          ) : filteredDestinations.length === 0 ? (
            <div className="py-16 text-center">
              <Globe2 className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <p className="text-base font-medium text-stone-700">No destinations found</p>
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {filteredDestinations.map((dest) => (
                <div
                  key={dest.id}
                  className="py-4 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-stone-50/70 p-3 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-16 sm:w-24 sm:h-18 rounded-lg overflow-hidden bg-stone-100 shrink-0 border border-stone-200">
                      <Image src={dest.heroImage} alt={dest.name} fill className="object-cover" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-[#181d1a]">{dest.name}</h3>
                        {dest.featured !== false && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#c5a059]/15 text-[#8c6b2d]">
                            Homepage Carousel
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-stone-100 text-stone-700 border border-stone-200">
                          {dest.categoryLabel || "Domestic • Resorts"}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 mt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-stone-400" />
                          {dest.country || "Kerala, India"}
                        </span>
                        <span>•</span>
                        <span>{dest.recommendedDuration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(dest)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50/60 text-amber-900 hover:bg-amber-100 text-xs font-medium cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    <Link
                      href={`/destinations/${dest.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 text-stone-700 hover:text-[#0e3826] text-xs font-medium"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDeleteDestination(dest.id, dest.name)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-medium cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
