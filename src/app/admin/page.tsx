"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Upload,
  Check,
  Trash2,
  ExternalLink,
  Sparkles,
  Building2,
  DollarSign,
  MapPin,
  FileText,
  Eye,
  AlertCircle,
  X,
  CheckCircle2,
  Pencil,
  RotateCcw,
  Compass,
  Globe2,
  LogOut,
} from "lucide-react";
import { Resort, ResortVilla } from "@/data/resorts";
import PackagesAdmin from "@/components/admin/PackagesAdmin";
import DestinationsAdmin from "@/components/admin/DestinationsAdmin";
import { broadcastExpressSync } from "@/lib/express-sync";

const PRESET_DESTINATIONS = [
  "Wayanad, Kerala",
  "900 Kandi, Wayanad",
  "Munnar, Kerala",
  "Thekkady, Kerala",
  "Alleppey, Kerala",
  "Vagamon, Kerala",
  "Kovalam, Kerala",
  "Varkala, Kerala",
  "Bekal, Kerala",
  "Goa, India",
  "Manali, Himachal Pradesh",
  "Kashmir, India",
  "Jaipur, Rajasthan",
  "Coorg, Karnataka",
  "Ooty, Tamil Nadu",
  "Dubai, UAE",
];

const PRESET_CATEGORIES: Resort["category"][] = [
  "Private Pool Villa",
  "Heritage Backwater Villa",
  "Tea Estate Bungalow",
  "Rainforest Treehouse",
  "Mountain Chalet",
  "Beachfront Stay",
  "Luxury Resort",
  "Budget Resort",
];

const POPULAR_AMENITIES = [
  "Private Pool",
  "Infinity Pool",
  "Valley View",
  "Mountain Vista",
  "Jacuzzi",
  "Plantation Trails",
  "Farm-to-Table Dining",
  "Spa & Ayurveda",
  "Balcony Deck",
  "Campfire & Stargazing",
  "Bathtub / Soaking Tub",
  "Wi-Fi & Workstation",
  "Candlelight Dinner",
  "Forest View",
  "Kids Play Area",
  "24/7 Butler Service",
];

const PRESET_PHOTOS = [
  {
    name: "Infinity Pool Valley",
    url: "/images/zeno-village/zeno-infinity-pool-valley.jpg",
  },
  {
    name: "Wooden Luxury Suite",
    url: "/images/zeno-village/zeno-wooden-suite.jpg",
  },
  {
    name: "A-Frame Glass Cabin",
    url: "/images/zeno-village/zeno-aframe-glass-cabin.jpg",
  },
  {
    name: "Canopy Treehouse",
    url: "/images/zeno-village/zeno-canopy-treehouse.jpg",
  },
  {
    name: "Forest Balcony",
    url: "/images/zeno-village/zeno-forest-treehouse-balcony.jpg",
  },
  {
    name: "Curved Nature Pod",
    url: "/images/zeno-village/zeno-curved-pod.jpg",
  },
  {
    name: "Glamping Pod Deck",
    url: "/images/zeno-village/zeno-glamping-pod-deck.jpg",
  },
  {
    name: "Elevated Chalet",
    url: "/images/zeno-village/zeno-elevated-chalet.jpg",
  },
  {
    name: "Stone Mountain Lodge",
    url: "/images/zeno-village/zeno-stone-lodge.jpg",
  },
  {
    name: "Round Wooden Cottage",
    url: "/images/zeno-village/zeno-round-wooden-cottage.jpg",
  },
  {
    name: "Pool Forest Panoramic",
    url: "/images/zeno-village/zeno-pool-forest-panoramic.jpg",
  },
  {
    name: "Mountain Shadow Villa",
    url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=85",
  },
  {
    name: "Heritage Backwaters",
    url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=85",
  },
];

export default function AdminPage() {
  const router = useRouter();
  const [adminSection, setAdminSection] = useState<"resorts" | "packages" | "destinations">("resorts");
  const [activeTab, setActiveTab] = useState<"add" | "list">("list");
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [packageCount, setPackageCount] = useState<number | null>(null);
  const [destinationCount, setDestinationCount] = useState<number | null>(null);
  const [editingExtraVillas, setEditingExtraVillas] = useState<ResortVilla[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // EDITING & FILTERING STATE
  const [editingResortId, setEditingResortId] = useState<string | null>(null);
  const [resortListFilter, setResortListFilter] = useState<"all" | "featured" | "budget">("all");

  // FORM STATE
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [destination, setDestination] = useState("Wayanad, Kerala");
  const [customDestination, setCustomDestination] = useState("");
  const [category, setCategory] = useState<Resort["category"]>("Private Pool Villa");
  const [pricePerNight, setPricePerNight] = useState("₹ 14,500 / Night");
  const [priceNote, setPriceNote] = useState("Includes breakfast, taxes & plantation trail");
  const [featured, setFeatured] = useState(true);
  const [budgetFriendly, setBudgetFriendly] = useState(false);
  const [heroImage, setHeroImage] = useState("/images/zeno-village/zeno-infinity-pool-valley.jpg");
  const [galleryImages, setGalleryImages] = useState<string[]>([
    "/images/zeno-village/zeno-infinity-pool-valley.jpg",
    "/images/zeno-village/zeno-wooden-suite.jpg",
    "/images/zeno-village/zeno-aframe-glass-cabin.jpg",
  ]);
  const [description, setDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([
    "Private Pool",
    "Valley View",
    "Plantation Trails",
    "Farm-to-Table Dining",
  ]);
  const [customAmenityInput, setCustomAmenityInput] = useState("");
  const [highlight1, setHighlight1] = useState("Private infinity pool overlooking misty Western Ghats");
  const [highlight2, setHighlight2] = useState("Curated plantation walks and authentic chef-curated dining");
  const [villaName, setVillaName] = useState("Signature Luxury Pool Villa");
  const [villaSize, setVillaSize] = useState("850 sq.ft.");
  const [villaView, setVillaView] = useState("Panoramic Forest & Valley Vista");

  // Image tab for hero image selector
  const [imageSelectorMode, setImageSelectorMode] = useState<"preset" | "upload" | "url">("preset");
  const [customUrlInput, setCustomUrlInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch resorts
  const fetchResorts = useCallback(async (showSpinner = false) => {
    try {
      if (showSpinner) setIsLoading(true);
      const res = await fetch("/api/resorts", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setResorts(data);
      }
    } catch (err) {
      console.error("Failed to load resorts:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/resorts", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data)) setResorts(data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setIsLoading(false);
      });
    fetch("/api/packages", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => {
        if (active && Array.isArray(d)) setPackageCount(d.length);
      })
      .catch(() => {});
    fetch("/api/destinations", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => {
        if (active && Array.isArray(d)) setDestinationCount(d.length);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" }).catch(() => {});
    router.replace("/admin/login");
    router.refresh();
  };

  const showNotification = (type: "success" | "error", message: string) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  // Reset Form
  const resetForm = (presetBudget = false) => {
    setEditingResortId(null);
    setName("");
    setTagline("");
    setDestination("Wayanad, Kerala");
    setCustomDestination("");
    setCategory(presetBudget ? "Budget Resort" : "Private Pool Villa");
    setPricePerNight(presetBudget ? "₹ 3,800 / Night" : "₹ 14,500 / Night");
    setPriceNote(
      presetBudget
        ? "Includes breakfast, Wi-Fi & complimentary morning tea"
        : "Includes breakfast, taxes & plantation trail"
    );
    setFeatured(!presetBudget);
    setBudgetFriendly(presetBudget);
    setHeroImage("/images/zeno-village/zeno-infinity-pool-valley.jpg");
    setGalleryImages([
      "/images/zeno-village/zeno-infinity-pool-valley.jpg",
      "/images/zeno-village/zeno-wooden-suite.jpg",
      "/images/zeno-village/zeno-aframe-glass-cabin.jpg",
    ]);
    setDescription("");
    setLongDescription("");
    setSelectedAmenities([
      "Private Pool",
      "Valley View",
      "Plantation Trails",
      "Farm-to-Table Dining",
    ]);
    setCustomAmenityInput("");
    setHighlight1("Private infinity pool overlooking misty Western Ghats");
    setHighlight2("Curated plantation walks and authentic chef-curated dining");
    setVillaName("Signature Luxury Pool Villa");
    setVillaSize("850 sq.ft.");
    setVillaView("Panoramic Forest & Valley Vista");
    setEditingExtraVillas([]);
  };

  // Populate form to edit existing resort
  const handleStartEdit = (resort: Resort) => {
    setEditingResortId(resort.id);
    setName(resort.name || "");
    setTagline(resort.tagline || "");

    if (PRESET_DESTINATIONS.includes(resort.destination)) {
      setDestination(resort.destination);
      setCustomDestination("");
    } else {
      setDestination("custom");
      setCustomDestination(resort.destination || "");
    }

    setCategory(resort.category || "Private Pool Villa");
    setPricePerNight(resort.pricePerNight || "");
    setPriceNote(resort.priceNote || "");
    setFeatured(Boolean(resort.featured));
    setBudgetFriendly(
      Boolean(
        resort.budgetFriendly ?? (resort.category || "").toLowerCase().includes("budget")
      )
    );
    setHeroImage(resort.heroImage || "/images/zeno-village/zeno-infinity-pool-valley.jpg");
    setGalleryImages(
      resort.galleryImages && resort.galleryImages.length > 0
        ? resort.galleryImages
        : [resort.heroImage || "/images/zeno-village/zeno-infinity-pool-valley.jpg"]
    );
    setDescription(resort.description || "");
    setLongDescription(resort.longDescription || "");
    setSelectedAmenities(resort.verifiedAmenities || []);
    setHighlight1(resort.curatedHighlights?.[0] || "");
    setHighlight2(resort.curatedHighlights?.[1] || "");

    if (resort.villas && resort.villas.length > 0) {
      setVillaName(resort.villas[0].name || "");
      setVillaSize(resort.villas[0].size || "");
      setVillaView(resort.villas[0].view || "");
      setEditingExtraVillas(resort.villas.slice(1));
    } else {
      setVillaName(`${resort.name} Signature Villa`);
      setVillaSize("850 sq.ft.");
      setVillaView("Panoramic Nature Vista");
      setEditingExtraVillas([]);
    }

    setActiveTab("add");
    window.scrollTo({ top: 0, behavior: "smooth" });
    showNotification("success", `Editing "${resort.name}". Make your changes below.`);
  };

  // Handle image upload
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
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Upload failed");
      }

      if (target === "hero") {
        setHeroImage(data.url);
        if (!galleryImages.includes(data.url)) {
          setGalleryImages((prev) => [data.url, ...prev]);
        }
      } else {
        if (!galleryImages.includes(data.url)) {
          setGalleryImages((prev) => [...prev, data.url]);
        }
      }
      showNotification("success", "Photo uploaded successfully!");
    } catch (err: unknown) {
      showNotification("error", err instanceof Error ? err.message : "Failed to upload photo");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // Handle PDF Brochure removed — clean amenity toggle below

  // Toggle amenity
  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter((a) => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const handleAddCustomAmenity = () => {
    if (customAmenityInput.trim() && !selectedAmenities.includes(customAmenityInput.trim())) {
      setSelectedAmenities([...selectedAmenities, customAmenityInput.trim()]);
      setCustomAmenityInput("");
    }
  };

  const removeGalleryImage = (url: string) => {
    setGalleryImages(galleryImages.filter((img) => img !== url));
  };

  // Submit resort (Create or Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showNotification("error", "Please enter a resort name");
      return;
    }

    const finalDestination = destination === "custom" ? customDestination.trim() : destination;
    if (!finalDestination) {
      showNotification("error", "Please specify a destination");
      return;
    }

    try {
      setIsSubmitting(true);

      const payload = {
        name: name.trim(),
        tagline: tagline.trim() || `Handpicked ${category} experience curated by PlanRoot Travels.`,
        destination: finalDestination,
        category,
        pricePerNight: pricePerNight.trim() || "₹ 15,000 / Night",
        priceNote: priceNote.trim() || "Includes breakfast & complimentary nature walks",
        featured,
        budgetFriendly,
        heroImage,
        galleryImages: galleryImages.length > 0 ? galleryImages : [heroImage],
        description:
          description.trim() ||
          `Escape into pure luxury at ${name.trim()}, nestled in the tranquil beauty of ${finalDestination}. Designed for discerning travelers seeking privacy, comfort, and nature.`,
        longDescription:
          longDescription.trim() ||
          `Set against the breathtaking landscapes of ${finalDestination}, ${name.trim()} offers an unparalleled retreat for honeymoons, private getaways, and luxury holidays. Experience world-class hospitality, curated local cuisine, and unmatched serenity.`,
        verifiedAmenities: selectedAmenities.length > 0 ? selectedAmenities : ["Private Pool", "Valley View"],
        curatedHighlights: [highlight1, highlight2].filter(Boolean),
        villas: [
          {
            id: `villa-${Date.now()}`,
            name: villaName.trim() || `${name.trim()} Premier Villa`,
            size: villaSize.trim() || "850 sq.ft.",
            view: villaView.trim() || "Panoramic Nature Vista",
            occupancy: "2-3 Guests",
            bedType: "King Bed",
            features: selectedAmenities.slice(0, 4),
            priceIndication: pricePerNight.trim() || "₹ 15,000 / Night",
            image: heroImage,
          },
          ...(editingResortId ? editingExtraVillas : []),
        ],
        policies: {
          checkIn: "2:00 PM",
          checkOut: "11:00 AM",
          cancellation: "Flexible alteration up to 7 days prior to check-in.",
          childPolicy: "Children welcome. Verified family-friendly suites and enclosed villas.",
        },
      };

      if (editingResortId) {
        // UPDATE existing resort
        const res = await fetch("/api/resorts", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editingResortId, ...payload }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Failed to update resort");
        }

        broadcastExpressSync("resorts");
        showNotification("success", `"${name}" updated & synced live!`);
      } else {
        // CREATE new resort
        const res = await fetch("/api/resorts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Failed to create resort");
        }

        broadcastExpressSync("resorts");
        showNotification("success", `"${name}" published & synced live!`);
      }

      resetForm();
      await fetchResorts();
      setActiveTab("list");
    } catch (err: unknown) {
      showNotification("error", err instanceof Error ? err.message : "Failed to save resort");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete a resort
  const handleDeleteResort = async (id: string, resortName: string) => {
    if (!window.confirm(`Are you sure you want to remove "${resortName}" from PlanRoot Travels?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/resorts?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete resort");
      }
      broadcastExpressSync("resorts");
      showNotification("success", `"${resortName}" removed & synced.`);
      setResorts(resorts.filter((r) => r.id !== id));
      if (editingResortId === id) {
        resetForm();
      }
    } catch (err: unknown) {
      showNotification("error", err instanceof Error ? err.message : "Failed to delete resort");
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF7F2] text-[#1A1614] pt-8 sm:pt-10 pb-20">
      {/* Toast Notification */}
      {notification && (
        <div
          className={`fixed top-24 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-lg shadow-xl border text-sm font-medium transition-all transform animate-in fade-in slide-in-from-top-4 duration-300 ${
            notification.type === "success"
              ? "bg-stone-900 text-white border-stone-700"
              : "bg-red-900 text-white border-red-700"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-[#E2BC84] shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-300 shrink-0" />
          )}
          <span>{notification.message}</span>
          <button
            onClick={() => setNotification(null)}
            className="ml-2 hover:opacity-75 cursor-pointer text-stone-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Card */}
        <div className="bg-[#111315] text-white rounded-2xl p-6 sm:p-7 mb-8 border border-stone-800 shadow-sm relative">
          {/* Section Switcher: Resorts vs Tour Packages vs Destinations */}
          <div className="flex flex-wrap items-center gap-2 mb-6 bg-stone-900/90 p-1.5 rounded-xl border border-stone-800 w-fit">
            <button
              type="button"
              onClick={() => setAdminSection("resorts")}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                adminSection === "resorts"
                  ? "bg-white text-stone-950 shadow-sm"
                  : "text-stone-400 hover:text-white hover:bg-stone-800/50"
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Resorts &amp; Villas ({resorts.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setAdminSection("packages")}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                adminSection === "packages"
                  ? "bg-white text-stone-950 shadow-sm"
                  : "text-stone-400 hover:text-white hover:bg-stone-800/50"
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Tour Packages{packageCount !== null ? ` (${packageCount})` : ""}</span>
            </button>

            <button
              type="button"
              onClick={() => setAdminSection("destinations")}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                adminSection === "destinations"
                  ? "bg-white text-stone-950 shadow-sm"
                  : "text-stone-400 hover:text-white hover:bg-stone-800/50"
              }`}
            >
              <Globe2 className="w-4 h-4" />
              <span>Destinations{destinationCount !== null ? ` (${destinationCount})` : ""}</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium tracking-wide bg-stone-800 text-stone-300 border border-stone-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Express Sync Active
                </span>
                <span className="text-xs text-stone-400">PlanRoot Travels</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                {adminSection === "resorts" ? (
                  <>Resort &amp; Villa Management</>
                ) : adminSection === "packages" ? (
                  <>Tour Package Management</>
                ) : (
                  <>Destination Management</>
                )}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-stone-400 font-normal">
                {adminSection === "resorts"
                  ? "Add, edit, and delete luxury resorts and private pool villas."
                  : adminSection === "packages"
                  ? "Add, edit, and delete holiday packages, itineraries, and pricing."
                  : "Add, edit, and delete destinations synced across homepage showcase."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={
                  adminSection === "resorts"
                    ? "/stays"
                    : adminSection === "packages"
                    ? "/packages"
                    : "/#destinations-section"
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 hover:text-white border border-stone-700 text-xs font-medium tracking-wide transition-colors"
              >
                <span>
                  View Live{" "}
                  {adminSection === "resorts"
                    ? "Resorts"
                    : adminSection === "packages"
                    ? "Packages"
                    : "Destinations"}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-red-950/60 text-stone-300 hover:text-red-200 border border-stone-700 hover:border-red-800/60 text-xs font-medium transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Resorts Navigation Tabs (Only shown when managing resorts) */}
          {adminSection === "resorts" && (
            <div className="flex flex-wrap items-center gap-2 mt-6 border-t border-stone-800 pt-4">
              <button
                onClick={() => {
                  resetForm(false);
                  setActiveTab("add");
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeTab === "add" && !budgetFriendly
                    ? "bg-white text-stone-950 font-semibold shadow-sm"
                    : "text-stone-400 hover:text-white hover:bg-stone-800/50"
                }`}
              >
                {editingResortId ? (
                  <>
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit Resort</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Featured Resort</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  resetForm(true);
                  setActiveTab("add");
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeTab === "add" && budgetFriendly && !editingResortId
                    ? "bg-[#E2BC84] text-[#110D0E] font-semibold shadow-sm"
                    : "text-[#E2BC84] hover:text-white hover:bg-stone-800/50 border border-[#E2BC84]/25"
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Budget Resort</span>
              </button>

              <button
                onClick={() => setActiveTab("list")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeTab === "list"
                    ? "bg-white text-stone-950 font-semibold shadow-sm"
                    : "text-stone-400 hover:text-white hover:bg-stone-800/50"
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>All Resorts ({resorts.length})</span>
              </button>
            </div>
          )}
        </div>

        {/* SECTION: TOUR PACKAGES */}
        {adminSection === "packages" && <PackagesAdmin onCountChange={setPackageCount} />}

        {/* SECTION: DESTINATIONS */}
        {adminSection === "destinations" && <DestinationsAdmin onCountChange={setDestinationCount} />}

        {/* SECTION: RESORTS (TAB 1: ADD OR EDIT RESORT) */}
        {adminSection === "resorts" && activeTab === "add" && (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Editing Notice Banner */}
            {editingResortId && (
              <div className="flex items-center justify-between p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-900">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-800">
                    <Pencil className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                      Editing Mode Active
                    </p>
                    <p className="text-sm font-bold text-stone-900">
                      You are currently updating: <span className="underline">{name}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => resetForm(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-medium cursor-pointer shadow-xs transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Cancel Edit & Add New</span>
                </button>
              </div>
            )}

            {/* Card 1: Essential Information */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-stone-100">
                <div className="w-8 h-8 rounded-full bg-[#610D13]/10 flex items-center justify-center text-[#610D13]">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#1A1614]">1. General Information</h2>
                  <p className="text-xs text-stone-500">Resort name, category, destination and tagline</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                {/* Resort Name */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Resort Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Vythiri Mist Resort, Wayanad"
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#610D13] focus:ring-1 focus:ring-[#610D13] outline-hidden text-sm text-[#1A1614] bg-stone-50/50"
                  />
                </div>

                {/* Destination Dropdown / Input */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Destination <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#610D13] focus:ring-1 focus:ring-[#610D13] outline-hidden text-sm text-[#1A1614] bg-stone-50/50"
                  >
                    {PRESET_DESTINATIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                    <option value="custom">+ Other / Custom Location...</option>
                  </select>

                  {destination === "custom" && (
                    <input
                      type="text"
                      value={customDestination}
                      onChange={(e) => setCustomDestination(e.target.value)}
                      placeholder="Enter city, state or country"
                      className="mt-2 w-full px-4 py-2 rounded-lg border border-stone-200 focus:border-[#610D13] text-sm text-[#1A1614]"
                    />
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => {
                      const nextCat = e.target.value as Resort["category"];
                      setCategory(nextCat);
                      if (!editingResortId) {
                        if (nextCat === "Budget Resort") {
                          setBudgetFriendly(true);
                          setFeatured(false);
                        } else {
                          setBudgetFriendly(false);
                          setFeatured(true);
                        }
                      }
                    }}
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#610D13] focus:ring-1 focus:ring-[#610D13] outline-hidden text-sm text-[#1A1614] bg-stone-50/50"
                  >
                    {PRESET_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tagline */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Tagline (One-sentence summary)
                  </label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="e.g. Luxury hillside private pool villa immersed in rainforest mist."
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#610D13] focus:ring-1 focus:ring-[#610D13] outline-hidden text-sm text-[#1A1614] bg-stone-50/50"
                  />
                </div>
              </div>
            </div>

            {/* Card 2: Pricing & Showcase Setting */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-stone-100">
                <div className="w-8 h-8 rounded-full bg-[#610D13]/10 flex items-center justify-center text-[#610D13]">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#1A1614]">2. Pricing & Showcase</h2>
                  <p className="text-xs text-stone-500">Nightly tariff, inclusions note, and visibility</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Price per Night
                  </label>
                  <input
                    type="text"
                    value={pricePerNight}
                    onChange={(e) => setPricePerNight(e.target.value)}
                    placeholder="e.g. ₹ 16,000 / Night"
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#610D13] outline-hidden text-sm text-[#1A1614] bg-stone-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Rate Inclusions Note
                  </label>
                  <input
                    type="text"
                    value={priceNote}
                    onChange={(e) => setPriceNote(e.target.value)}
                    placeholder="e.g. Includes breakfast, taxes & nature walk"
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#610D13] outline-hidden text-sm text-[#1A1614] bg-stone-50/50"
                  />
                </div>

                <div className="sm:col-span-2 pt-2 flex flex-col sm:flex-row gap-4 sm:gap-8 p-4 rounded-xl bg-stone-50/80 border border-stone-200/70">
                  <label className="inline-flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="w-4 h-4 text-[#610D13] rounded border-stone-300 focus:ring-[#610D13]"
                    />
                    <span className="text-sm font-medium text-stone-800">
                      Show in Featured Resorts &amp; Villas
                    </span>
                  </label>

                  <label className="inline-flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={budgetFriendly}
                      onChange={(e) => setBudgetFriendly(e.target.checked)}
                      className="w-4 h-4 text-[#610D13] rounded border-stone-300 focus:ring-[#610D13]"
                    />
                    <span className="text-sm font-medium text-stone-800">
                      Show in Budget Resorts Section
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Card 3: Resort Photography & Hero Image */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-stone-100">
                <div className="w-8 h-8 rounded-full bg-[#610D13]/10 flex items-center justify-center text-[#610D13]">
                  <Upload className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#1A1614]">3. Resort Photography</h2>
                  <p className="text-xs text-stone-500">
                    Upload your high-res photos or choose from verified Kerala presets
                  </p>
                </div>
              </div>

              {/* Hero Image Preview */}
              <div className="mb-6">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">
                  Main Hero Image (Card & Header View)
                </label>
                <div className="relative aspect-16/9 sm:aspect-21/9 max-h-72 w-full rounded-xl overflow-hidden border border-stone-200 bg-stone-100 shadow-inner">
                  {heroImage && (
                    <Image
                      src={heroImage}
                      alt="Hero preview"
                      fill
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                    <p className="text-xs text-white/90 font-mono truncate">{heroImage}</p>
                  </div>
                </div>
              </div>

              {/* Mode Selector Tabs */}
              <div className="flex items-center gap-2 mb-4 border-b border-stone-100 pb-3">
                <button
                  type="button"
                  onClick={() => setImageSelectorMode("preset")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                    imageSelectorMode === "preset"
                      ? "bg-[#610D13] text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  Choose From Preset Library ({PRESET_PHOTOS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setImageSelectorMode("upload")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                    imageSelectorMode === "upload"
                      ? "bg-[#610D13] text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  Upload New Photo
                </button>
                <button
                  type="button"
                  onClick={() => setImageSelectorMode("url")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                    imageSelectorMode === "url"
                      ? "bg-[#610D13] text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  Direct Image URL
                </button>
              </div>

              {/* Mode 1: Preset library grid */}
              {imageSelectorMode === "preset" && (
                <div className="space-y-2">
                  <p className="text-xs text-stone-500">
                    Click any image to set it as the Hero Photo. (You can also add it to the gallery).
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5 max-h-60 overflow-y-auto p-1 border border-stone-200 rounded-xl bg-stone-50/50">
                    {PRESET_PHOTOS.map((p, idx) => {
                      const isSelected = heroImage === p.url;
                      return (
                        <div
                          key={idx}
                          onClick={() => setHeroImage(p.url)}
                          className={`relative aspect-4/3 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                            isSelected
                              ? "border-[#610D13] ring-2 ring-[#B87D3B]"
                              : "border-transparent hover:opacity-90 opacity-75"
                          }`}
                        >
                          <Image src={p.url} alt={p.name} fill className="object-cover" />
                          <div className="absolute inset-0 bg-black/25 flex items-end p-1">
                            <span className="text-[10px] text-white font-medium truncate">
                              {p.name}
                            </span>
                          </div>
                          {isSelected && (
                            <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#610D13] text-white flex items-center justify-center">
                              <Check className="w-2.5 h-2.5" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Mode 2: Upload File */}
              {imageSelectorMode === "upload" && (
                <div className="p-6 border-2 border-dashed border-stone-300 rounded-xl bg-stone-50/50 text-center">
                  <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-stone-700 mb-1">
                    Upload image from your device
                  </p>
                  <p className="text-xs text-stone-400 mb-4">
                    Supports JPG, PNG, WEBP (stored in public/images/uploads)
                  </p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, "hero")}
                    className="hidden"
                    id="hero-file-input"
                  />
                  <label
                    htmlFor="hero-file-input"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-stone-900 text-white text-xs font-medium cursor-pointer hover:bg-black transition-colors ${
                      isUploading ? "opacity-50 pointer-events-none" : ""
                    }`}
                  >
                    {isUploading ? "Uploading..." : "Select File & Set As Hero"}
                  </label>
                </div>
              )}

              {/* Mode 3: Direct URL */}
              {imageSelectorMode === "url" && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customUrlInput}
                    onChange={(e) => setCustomUrlInput(e.target.value)}
                    placeholder="https://example.com/photo.jpg or /images/..."
                    className="flex-1 px-4 py-2.5 rounded-lg border border-stone-200 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (customUrlInput.trim()) {
                        setHeroImage(customUrlInput.trim());
                        if (!galleryImages.includes(customUrlInput.trim())) {
                          setGalleryImages([...galleryImages, customUrlInput.trim()]);
                        }
                        setCustomUrlInput("");
                      }
                    }}
                    className="px-4 py-2.5 rounded-lg bg-[#610D13] text-white text-xs font-medium hover:bg-[#161112]"
                  >
                    Apply URL
                  </button>
                </div>
              )}

              {/* Additional Gallery Photos Section */}
              <div className="mt-8 pt-6 border-t border-stone-100">
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                    Resort Gallery Photos ({galleryImages.length})
                  </label>
                  <label
                    htmlFor="gallery-file-input"
                    className="inline-flex items-center gap-1.5 text-xs text-[#610D13] hover:underline font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Upload more to gallery</span>
                  </label>
                  <input
                    type="file"
                    id="gallery-file-input"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, "gallery")}
                    className="hidden"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="group relative aspect-4/3 rounded-lg overflow-hidden border border-stone-200 bg-stone-100"
                    >
                      <Image src={img} alt="Gallery" fill className="object-cover" />
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(img)}
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-600/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700 cursor-pointer"
                        title="Remove photo"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 4: Verified Amenities */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-stone-100">
                <div className="w-8 h-8 rounded-full bg-[#610D13]/10 flex items-center justify-center text-[#610D13]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#1A1614]">4. Verified Amenities</h2>
                  <p className="text-xs text-stone-500">
                    Select features available at this resort or add custom amenities
                  </p>
                </div>
              </div>

              {/* Amenity Chips */}
              <div className="flex flex-wrap gap-2 mb-4">
                {POPULAR_AMENITIES.map((amenity) => {
                  const isChecked = selectedAmenities.includes(amenity);
                  return (
                    <button
                      key={amenity}
                      type="button"
                      onClick={() => toggleAmenity(amenity)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        isChecked
                          ? "bg-[#610D13] text-[#E2BC84] shadow-xs"
                          : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                      }`}
                    >
                      {isChecked ? (
                        <Check className="w-3 h-3 text-[#E2BC84]" />
                      ) : (
                        <Plus className="w-3 h-3 text-stone-400" />
                      )}
                      <span>{amenity}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Amenity Adder */}
              <div className="flex gap-2 max-w-md pt-2">
                <input
                  type="text"
                  value={customAmenityInput}
                  onChange={(e) => setCustomAmenityInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustomAmenity();
                    }
                  }}
                  placeholder="Type custom amenity (e.g. Helipad, Heated Pool)"
                  className="flex-1 px-3.5 py-2 rounded-lg border border-stone-200 text-xs text-[#1A1614]"
                />
                <button
                  type="button"
                  onClick={handleAddCustomAmenity}
                  className="px-3.5 py-2 rounded-lg bg-stone-800 text-white text-xs font-medium hover:bg-black cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Card 5: Story & Descriptions */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-stone-100">
                <div className="w-8 h-8 rounded-full bg-[#610D13]/10 flex items-center justify-center text-[#610D13]">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#1A1614]">5. Resort Story & Description</h2>
                  <p className="text-xs text-stone-500">Editorial review, landscape description, and highlights</p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                    Short Overview (Card & Quick View Modal)
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the atmosphere, privacy, architecture, and appeal of this property..."
                    className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-[#610D13] outline-hidden text-sm text-[#1A1614] bg-stone-50/50"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                      Curated Highlight #1
                    </label>
                    <input
                      type="text"
                      value={highlight1}
                      onChange={(e) => setHighlight1(e.target.value)}
                      placeholder="e.g. Private heated plunge pool with unobstructed valley vistas"
                      className="w-full px-4 py-2 rounded-lg border border-stone-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1.5">
                      Curated Highlight #2
                    </label>
                    <input
                      type="text"
                      value={highlight2}
                      onChange={(e) => setHighlight2(e.target.value)}
                      placeholder="e.g. Farm-to-table organic Kerala specialties and sunset tea"
                      className="w-full px-4 py-2 rounded-lg border border-stone-200 text-xs"
                    />
                  </div>
                </div>

                {/* Villa details */}
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#610D13] mb-3">
                    Primary Villa Configuration
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] text-stone-500 mb-1">Villa Category Name</label>
                      <input
                        type="text"
                        value={villaName}
                        onChange={(e) => setVillaName(e.target.value)}
                        placeholder="Signature Pool Villa"
                        className="w-full px-3 py-1.5 rounded border border-stone-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-stone-500 mb-1">Villa Size</label>
                      <input
                        type="text"
                        value={villaSize}
                        onChange={(e) => setVillaSize(e.target.value)}
                        placeholder="850 sq.ft."
                        className="w-full px-3 py-1.5 rounded border border-stone-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-stone-500 mb-1">View Type</label>
                      <input
                        type="text"
                        value={villaView}
                        onChange={(e) => setVillaView(e.target.value)}
                        placeholder="Forest & Valley View"
                        className="w-full px-3 py-1.5 rounded border border-stone-200 text-xs bg-white"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Action Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-white rounded-2xl border border-stone-200/80 shadow-md">
              <div>
                <p className="text-sm font-semibold text-[#1A1614]">
                  {editingResortId
                    ? `Ready to update "${name}"?`
                    : "Ready to publish this resort?"}
                </p>
                <p className="text-xs text-stone-500">
                  {editingResortId
                    ? "Changes will be reflected immediately in all showcases and detail views."
                    : "It will immediately become visible in the Featured Resorts showcase and stays directory."}
                </p>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {editingResortId && (
                  <button
                    type="button"
                    onClick={() => resetForm(false)}
                    className="w-full sm:w-auto px-5 py-3 rounded-full border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-stone-900 text-white hover:bg-black text-xs font-semibold tracking-wider uppercase transition-all shadow-md cursor-pointer ${
                    isSubmitting ? "opacity-60 pointer-events-none" : ""
                  }`}
                >
                  {editingResortId ? (
                    <>
                      <Pencil className="w-4 h-4" />
                      <span>{isSubmitting ? "Saving Changes..." : "Save & Update Resort"}</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>{isSubmitting ? "Publishing Resort..." : "Publish Resort"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* SECTION: RESORTS (TAB 2: MANAGE ALL RESORTS) */}
        {adminSection === "resorts" && activeTab === "list" && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-6 border-b border-stone-100">
              <div>
                <h2 className="text-lg font-semibold text-[#1A1614]">
                  Active Resorts ({resorts.length})
                </h2>
                <p className="text-xs text-stone-500">
                  Live inventory synced with Featured Resorts &amp; Budget Resorts showcases
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetForm(true);
                    setActiveTab("add");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#610D13]/30 text-[#610D13] hover:bg-[#610D13] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Budget Resort</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetForm(false);
                    setActiveTab("add");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#610D13] text-[#E2BC84] text-xs font-semibold uppercase tracking-wider hover:bg-[#161112] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Resort</span>
                </button>
              </div>
            </div>

            {/* Quick Section Filter */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {(
                [
                  { id: "all", label: `All (${resorts.length})` },
                  {
                    id: "featured",
                    label: `Featured (${resorts.filter((r) => r.featured !== false).length})`,
                  },
                  {
                    id: "budget",
                    label: `Budget Resorts (${resorts.filter((r) => r.budgetFriendly || (r.category || "").toLowerCase().includes("budget")).length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setResortListFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    resortListFilter === tab.id
                      ? "bg-[#141112] text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {isLoading ? (
              <div className="py-16 text-center text-sm text-stone-500">
                Loading resorts database...
              </div>
            ) : resorts.length === 0 ? (
              <div className="py-16 text-center">
                <Building2 className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                <p className="text-base font-medium text-stone-700">No resorts found</p>
                <p className="text-xs text-stone-500 mt-1">
                  Click the button above to add your first resort.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {resorts
                  .filter((r) => {
                    if (resortListFilter === "featured") return r.featured !== false;
                    if (resortListFilter === "budget") {
                      return r.budgetFriendly || (r.category || "").toLowerCase().includes("budget");
                    }
                    return true;
                  })
                  .map((resort) => (
                  <div
                    key={resort.id}
                    className="py-4 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-stone-50/70 p-3 rounded-xl transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      {/* Image Thumbnail */}
                      <div className="relative w-20 h-16 sm:w-24 sm:h-18 rounded-lg overflow-hidden bg-stone-100 shrink-0 border border-stone-200">
                        <Image
                          src={resort.heroImage}
                          alt={resort.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-semibold text-[#1A1614]">
                            {resort.name}
                          </h3>
                          {resort.featured && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#B87D3B]/15 text-[#8c6b2d]">
                              Featured
                            </span>
                          )}
                          {(resort.budgetFriendly ||
                            (resort.category || "").toLowerCase().includes("budget")) && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/15 text-emerald-800 border border-emerald-500/25">
                              Budget Resort
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 mt-1">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-stone-400" />
                            {resort.destination}
                          </span>
                          <span>•</span>
                          <span className="text-[#610D13] font-medium">
                            {resort.category}
                          </span>
                          <span>•</span>
                          <span className="font-semibold text-stone-800">
                            {resort.pricePerNight}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(resort)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50/60 text-amber-900 hover:bg-amber-100 text-xs font-medium transition-colors cursor-pointer"
                        title="Edit Resort Details"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <Link
                        href={`/stays/${resort.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 text-stone-700 hover:text-[#610D13] hover:border-[#610D13] text-xs font-medium transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDeleteResort(resort.id, resort.name)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-medium transition-colors cursor-pointer"
                        title="Delete Resort"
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
    </div>
  );
}
