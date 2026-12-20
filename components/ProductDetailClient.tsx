"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  User,
} from "lucide-react";
import type { Product, ProductColor } from "@/data/products";
import { GOOGLE_SHEETS_WEBHOOK, WHATSAPP_BASE_URL } from "@/lib/config";
import TrustBadges from "@/components/TrustBadges";
import FaqAccordion from "@/components/FaqAccordion";

interface ProductDetailClientProps {
  product: Product;
}

function isValidMoroccanPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  return /^(?:(?:\+|00)212|0)?[567]\d{8}$/.test(cleaned);
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product.colors[0]
  );
  const [activeImage, setActiveImage] = useState<string>(
    product.colors[0]?.image || product.coverImage
  );
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [quantity, setQuantity] = useState<number>(1);

  // Order form fields
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<
    string | null
  >(null);

  const total = product.price * quantity;
  const savings = (product.oldPrice - product.price) * quantity;

  // Deduplicated gallery thumbnails: coverImage + unique color images
  const galleryThumbnails = useMemo(() => {
    const items: { image: string; label: string; color?: ProductColor }[] = [];
    const seen = new Set<string>();

    if (!seen.has(product.coverImage)) {
      seen.add(product.coverImage);
      items.push({ image: product.coverImage, label: "جميع الألوان" });
    }

    for (const color of product.colors) {
      if (!seen.has(color.image)) {
        seen.add(color.image);
        items.push({ image: color.image, label: color.name, color });
      }
    }

    return items;
  }, [product]);

  const handleSelectColor = (color: ProductColor) => {
    setSelectedColor(color);
    setActiveImage(color.image);
  };

  const handleSelectThumbnail = (item: {
    image: string;
    color?: ProductColor;
  }) => {
    setActiveImage(item.image);
    if (item.color) {
      setSelectedColor(item.color);
    }
  };

  const decrementQty = () => setQuantity((q) => Math.max(1, q - 1));
  const incrementQty = () => setQuantity((q) => Math.min(10, q + 1));

  const scrollToOrderForm = () => {
    const el = document.getElementById("order-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedCity = city.trim();
    const trimmedAddress = address.trim();

    if (trimmedName.length < 3) {
      setError("المرجو إدخال الاسم الكامل بشكل صحيح.");
      return;
    }

    if (!isValidMoroccanPhone(trimmedPhone)) {
      setError("المرجو إدخال رقم هاتف مغربي صحيح (مثال: 0612345678).");
      return;
    }

    if (trimmedCity.length < 2) {
      setError("المرجو إدخال اسم المدينة.");
      return;
    }

    setIsSubmitting(true);

    const orderPayload = {
      date: new Date().toISOString(),
      sku: product.sku,
      product: `${product.name} (${product.subtitle})`,
      color: selectedColor.name,
      size: selectedSize,
      quantity,
      total,
      fullName: trimmedName,
      phone: trimmedPhone,
      city: trimmedCity,
      address: trimmedAddress || "—",
    };

    // 1. Send order JSON to Google Sheets Webhook (no-cors)
    if (GOOGLE_SHEETS_WEBHOOK) {
      try {
        await fetch(GOOGLE_SHEETS_WEBHOOK, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(orderPayload),
        });
      } catch {
        // Non-blocking: proceed to WhatsApp confirmation even if webhook fails
      }
    }

    // 2. Build pre-filled WhatsApp confirmation message
    const whatsappLines = [
      "السلام عليكم وئام فاشن، أريد تأكيد طلبي:",
      `• المنتج: ${product.name} (${product.subtitle})`,
      `• الكود (SKU): ${product.sku}`,
      `• اللون: ${selectedColor.name}`,
      `• المقاس: ${selectedSize}`,
      `• الكمية: ${quantity}`,
      `• المجموع: ${total} درهم (الدفع عند الاستلام)`,
      "——————————————",
      `• الاسم الكامل: ${trimmedName}`,
      `• رقم الهاتف: ${trimmedPhone}`,
      `• المدينة: ${trimmedCity}`,
      ...(trimmedAddress ? [`• العنوان: ${trimmedAddress}`] : []),
    ];

    const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
      whatsappLines.join("\n")
    )}`;

    setSubmittedWhatsappUrl(whatsappUrl);
    setIsSubmitting(false);

    // Open WhatsApp confirmation in a new tab
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#FAF8F5] pb-24 lg:pb-12">
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 pt-4 pb-2">
        <nav
          aria-label="مسار التنقل"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#111111]/60"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-[#B08968] transition-colors font-medium"
          >
            <ChevronRight className="w-4 h-4" />
            <span>الرئيسية</span>
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-bold">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <div className="max-w-6xl mx-auto px-4 pt-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left/Right Column (RTL First): Image Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-32 space-y-3">
            {/* Main Photo */}
            <div className="relative aspect-[4/5] w-full bg-white border border-[#E8DFD3] rounded-2xl overflow-hidden shadow-xs">
              <img
                src={activeImage}
                alt={`${product.name} - ${selectedColor.name}`}
                className="w-full h-full object-cover object-top transition-opacity duration-300"
              />
              <span className="absolute top-3.5 right-3.5 bg-[#111111] text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-xs">
                جديد
              </span>
              <span className="absolute bottom-3.5 right-3.5 bg-white/95 backdrop-blur-xs border border-[#E8DFD3] text-[#111111] text-xs font-bold px-3 py-1.5 rounded-full shadow-xs flex items-center gap-1.5">
                <span
                  className="w-3 h-3 rounded-full border border-[#E8DFD3]"
                  style={{ backgroundColor: selectedColor.hex }}
                />
                <span>{selectedColor.name}</span>
              </span>
            </div>

            {/* Clickable Thumbnails Strip */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {galleryThumbnails.map((item) => {
                const isActive = activeImage === item.image;
                return (
                  <button
                    key={item.image}
                    type="button"
                    onClick={() => handleSelectThumbnail(item)}
                    aria-label={item.label}
                    className={`relative shrink-0 w-18 h-22 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-white ${
                      isActive
                        ? "border-[#B08968] ring-2 ring-[#B08968]/25"
                        : "border-[#E8DFD3] opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.label}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Second Column: Details + Selectors + Direct COD Order Form */}
          <div className="lg:col-span-6 space-y-5">
            {/* Title, Fabric, Price */}
            <div className="bg-white border border-[#E8DFD3] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B08968] bg-[#FAF8F5] border border-[#E8DFD3] px-3 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{product.fabric}</span>
                  </span>
                  <span className="text-[11px] font-medium text-[#111111]/45">
                    SKU: {product.sku}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111] leading-tight pt-1">
                  {product.name}{" "}
                  <span className="text-base sm:text-lg font-bold text-[#B08968]">
                    ({product.subtitle})
                  </span>
                </h1>
              </div>

              {/* Pricing & Offer */}
              <div className="flex flex-wrap items-center gap-3 pb-3 border-b border-[#E8DFD3]">
                <span className="text-3xl font-extrabold text-[#111111]">
                  {product.price}{" "}
                  <span className="text-base font-bold">د.م</span>
                </span>
                <span className="text-lg text-[#111111]/40 line-through font-semibold">
                  {product.oldPrice} د.م
                </span>
                <span className="bg-[#B08968] text-white text-xs font-bold px-3 py-1 rounded-full">
                  عرض خاص
                </span>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-[15px] text-[#111111]/75 leading-relaxed">
                {product.description}
              </p>

              {/* Circular Color Swatches */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-[#111111]">
                    اللون المختار:{" "}
                    <span className="text-[#B08968]">{selectedColor.name}</span>
                  </span>
                  <span className="text-xs text-[#111111]/55">
                    اضغطي على اللون لمعاينة الصورة
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {product.colors.map((color) => {
                    const isSelected = selectedColor.name === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => handleSelectColor(color)}
                        title={color.name}
                        aria-label={`اختيار اللون ${color.name}`}
                        aria-pressed={isSelected}
                        className={`w-10 h-10 rounded-full transition-all cursor-pointer border border-black/15 ${
                          isSelected
                            ? "ring-2 ring-[#111111] ring-offset-2 scale-105"
                            : "hover:scale-105"
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-[#111111]">
                    المقاس:{" "}
                    <span className="text-[#B08968]">{selectedSize}</span>
                  </span>
                </div>

                <div className="grid grid-cols-6 gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={isSelected}
                        className={`min-h-[44px] rounded-xl font-bold text-sm transition-all cursor-pointer border ${
                          isSelected
                            ? "bg-[#111111] text-white border-[#111111] shadow-xs"
                            : "bg-[#FAF8F5] text-[#111111] border-[#E8DFD3] hover:border-[#B08968]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Direct COD Order Form (#order-form) */}
            <section
              id="order-form"
              className="scroll-mt-32 bg-white border-2 border-[#B08968]/45 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="text-center space-y-1 pb-2 border-b border-[#E8DFD3]">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#111111]">
                  املئي الاستمارة للطلب الآن
                </h2>
                <p className="text-xs sm:text-sm text-[#111111]/65">
                  الدفع عند الاستلام فقط — التوصيل السريع لجميع مدن المغرب
                </p>
              </div>

              {/* Selected Summary Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF8F5] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-bold text-[#111111]">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <span>{selectedColor.name}</span>
                  <span className="text-[#111111]/35">|</span>
                  <span>المقاس: {selectedSize}</span>
                </div>
                <span className="text-[#B08968] font-bold">
                  وفّرتي {savings} د.م
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs sm:text-sm font-bold text-[#111111] mb-1.5"
                  >
                    الاسم الكامل <span className="text-[#B08968]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#B08968] absolute top-1/2 -translate-y-1/2 right-3.5 pointer-events-none" />
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="مثال: سلمى بنعلي"
                      className="w-full bg-[#FAF8F5] border border-[#E8DFD3] focus:border-[#B08968] focus:bg-white rounded-xl py-3 pr-10 pl-4 text-sm text-[#111111] placeholder:text-[#111111]/40 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs sm:text-sm font-bold text-[#111111] mb-1.5"
                  >
                    رقم الهاتف <span className="text-[#B08968]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#B08968] absolute top-1/2 -translate-y-1/2 right-3.5 pointer-events-none" />
                    <input
                      id="phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="06 12 34 56 78"
                      className="w-full text-right bg-[#FAF8F5] border border-[#E8DFD3] focus:border-[#B08968] focus:bg-white rounded-xl py-3 pr-10 pl-4 text-sm text-[#111111] placeholder:text-[#111111]/40 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* City */}
                <div>
                  <label
                    htmlFor="city"
                    className="block text-xs sm:text-sm font-bold text-[#111111] mb-1.5"
                  >
                    المدينة <span className="text-[#B08968]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#B08968] absolute top-1/2 -translate-y-1/2 right-3.5 pointer-events-none" />
                    <input
                      id="city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="مثال: الدار البيضاء، الرباط، مراكش..."
                      className="w-full bg-[#FAF8F5] border border-[#E8DFD3] focus:border-[#B08968] focus:bg-white rounded-xl py-3 pr-10 pl-4 text-sm text-[#111111] placeholder:text-[#111111]/40 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Address (Optional) */}
                <div>
                  <label
                    htmlFor="address"
                    className="block text-xs sm:text-sm font-bold text-[#111111] mb-1.5"
                  >
                    العنوان{" "}
                    <span className="text-xs font-normal text-[#111111]/50">
                      (اختياري)
                    </span>
                  </label>
                  <input
                    id="address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="الحي، الشارع، رقم العمارة..."
                    className="w-full bg-[#FAF8F5] border border-[#E8DFD3] focus:border-[#B08968] focus:bg-white rounded-xl py-3 px-4 text-sm text-[#111111] placeholder:text-[#111111]/40 outline-none transition-colors"
                  />
                </div>

                {/* Quantity & Live Total */}
                <div className="flex items-center justify-between gap-3 bg-[#FAF8F5] border border-[#E8DFD3] rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-[#111111]">
                      الكمية:
                    </span>
                    <div className="inline-flex items-center bg-white border border-[#E8DFD3] rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={decrementQty}
                        aria-label="إنقاص الكمية"
                        className="w-9 h-9 flex items-center justify-center text-[#111111] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-9 text-center font-extrabold text-sm text-[#111111]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={incrementQty}
                        aria-label="زيادة الكمية"
                        className="w-9 h-9 flex items-center justify-center text-[#111111] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="text-left">
                    <span className="block text-[11px] text-[#111111]/60">
                      المجموع الإجمالي
                    </span>
                    <span className="text-lg sm:text-xl font-extrabold text-[#111111]">
                      {total} <span className="text-xs font-bold">د.م</span>
                    </span>
                  </div>
                </div>

                {/* Validation Error */}
                {error && (
                  <div
                    role="alert"
                    className="bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-semibold rounded-xl px-4 py-2.5"
                  >
                    {error}
                  </div>
                )}

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#111111] hover:bg-[#B08968] disabled:opacity-60 text-white font-extrabold py-4 px-5 rounded-xl text-base shadow-sm transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>
                    {isSubmitting
                      ? "جاري تسجيل طلبك..."
                      : `اضغط هنا للطلب — ${total} درهم`}
                  </span>
                </button>
              </form>

              {/* Post-Submit Confirmation Box */}
              {submittedWhatsappUrl && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-3 text-center">
                  <div className="inline-flex items-center gap-2 text-emerald-800 font-extrabold text-sm sm:text-base">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>تم تسجيل طلبك بنجاح!</span>
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-900/80">
                    إلى ما تفتحش ليك واتساب تلقائياً، ضغطي على الزر لتأكيد الطلب
                    مباشرة مع فريق وئام فاشن:
                  </p>
                  <a
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB858] text-white font-bold px-5 py-2.5 rounded-full text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>تأكيد الطلب عبر واتساب</span>
                  </a>
                </div>
              )}
            </section>

            {/* 4 Compact Trust Badges */}
            <TrustBadges compact />

            {/* FAQ Accordion */}
            <FaqAccordion />
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar (Mobile) */}
      <div className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#E8DFD3] px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="max-w-lg mx-auto flex items-center gap-2.5">
          <div className="inline-flex items-center bg-[#FAF8F5] border border-[#E8DFD3] rounded-xl overflow-hidden shrink-0">
            <button
              type="button"
              onClick={decrementQty}
              aria-label="إنقاص الكمية"
              className="w-10 h-11 flex items-center justify-center text-[#111111] active:bg-[#E8DFD3]/50 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-extrabold text-sm text-[#111111]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={incrementQty}
              aria-label="زيادة الكمية"
              className="w-10 h-11 flex items-center justify-center text-[#111111] active:bg-[#E8DFD3]/50 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToOrderForm}
            className="flex-1 bg-[#111111] active:bg-[#B08968] text-white font-extrabold h-11 px-4 rounded-xl text-sm shadow-xs transition-colors cursor-pointer"
          >
            اضغط هنا للطلب ({total} د.م)
          </button>
        </div>
      </div>
    </div>
  );
}
