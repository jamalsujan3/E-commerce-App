import React, { useState } from "react";
import { 
  Package, Search, PlusCircle, Edit, Trash2, Tag, Check, Image, Layers, Grid,
  ToggleLeft, CheckSquare, Settings2, Sliders, ChevronDown, CheckCircle, Info
} from "lucide-react";
import { Product, Category } from "../types";

interface AdminProductsTabProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  collections: string[];
  setCollections: React.Dispatch<React.SetStateAction<string[]>>;
  triggerAdminToast: (msg: string) => void;
}

export const AdminProductsTab: React.FC<AdminProductsTabProps> = ({
  products,
  setProducts,
  categories,
  setCategories,
  collections,
  setCollections,
  triggerAdminToast
}) => {
  const [activeSubtab, setActiveSubtab] = useState<"products" | "categories" | "collections">("products");
  
  // Search and filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Selection states for Modals
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [showAddCollectionModal, setShowAddCollectionModal] = useState(false);
  const [editingCollection, setEditingCollection] = useState<string | null>(null);

  // Form states - Products
  const [pSku, setPSku] = useState("");
  const [pName, setPName] = useState("");
  const [pPrice, setPPrice] = useState(3800);
  const [pSalePrice, setPSalePrice] = useState<number | undefined>(undefined);
  const [pBadge, setPBadge] = useState<"" | "New" | "Limited Stock" | "Eid Collection" | "Wedding Collection" | "New Arrival">("New");
  const [pFabric, setPFabric] = useState("");
  const [pWork, setPWork] = useState("");
  const [pCollection, setPCollection] = useState("");
  const [pOccasion, setPOccasion] = useState("");
  const [pImage, setPImage] = useState("");
  const [pDescription, setPDescription] = useState("");
  const [pFabricCare, setPFabricCare] = useState("");
  const [pStockM, setPStockM] = useState(15);
  const [pStockL, setPStockL] = useState(10);
  const [pStockXL, setPStockXL] = useState(8);
  const [pStockXXL, setPStockXXL] = useState(5);
  const [pIsFeatured, setPIsFeatured] = useState(false);

  // Form states - Category
  const [catName, setCatName] = useState("");
  const [catImage, setCatImage] = useState("");

  // Form states - Collection
  const [collName, setCollName] = useState("");

  // Populate edits helper
  const openEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setPSku(prod.sku);
    setPName(prod.name);
    setPPrice(prod.price);
    // Support mock pricing difference
    setPFabric(prod.fabric);
    setPWork(prod.work);
    setPCollection(prod.collection);
    setPOccasion(prod.occasion);
    setPImage(prod.image);
    setPDescription(prod.description);
    setPFabricCare(prod.fabricCare);
    setPStockM(prod.sizes.find(s => s.size === "M")?.stock || 0);
    setPStockL(prod.sizes.find(s => s.size === "L")?.stock || 0);
    setPStockXL(prod.sizes.find(s => s.size === "XL")?.stock || 0);
    setPStockXXL(prod.sizes.find(s => s.size === "XXL")?.stock || 0);
    setPBadge(prod.badge || "");
    setShowAddProductModal(true);
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName || !pSku) return;

    const sizesArray = [
      { size: "M", stock: pStockM },
      { size: "L", stock: pStockL },
      { size: "XL", stock: pStockXL },
      { size: "XXL", stock: pStockXXL }
    ];

    if (editingProduct) {
      // Edit mode
      setProducts(prev => prev.map(p => {
        if (p.id === editingProduct.id) {
          return {
            ...p,
            sku: pSku,
            name: pName,
            price: pPrice,
            badge: pBadge ? pBadge : undefined,
            fabric: pFabric,
            work: pWork,
            collection: pCollection || "Eid Collection 2026",
            occasion: pOccasion,
            image: pImage || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=350&auto=format&fit=crop",
            description: pDescription,
            fabricCare: pFabricCare || "Wash dry-clean or soft manual rinse.",
            sizes: sizesArray
          };
        }
        return p;
      }));
      triggerAdminToast(`Product ${pName} updated within system ledger.`);
    } else {
      // Add mode
      const newId = pSku.toUpperCase();
      const newProduct: Product = {
        id: newId,
        sku: pSku,
        name: pName,
        price: pPrice,
        badge: pBadge ? pBadge : undefined,
        fabric: pFabric || "Bespoke Silk Blend",
        work: pWork || "Detailed Artisanal Zardozi Embroidery",
        collection: pCollection || "Eid Collection 2026",
        occasion: pOccasion || "Festive Gatherings",
        image: pImage || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=350&auto=format&fit=crop",
        images: [pImage || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=350&auto=format&fit=crop"],
        description: pDescription || "A luxury traditional piece designed by our inhouse studio designers.",
        fabricCare: pFabricCare || "Gentle cold handwash only.",
        deliveryInfo: "24-48 hours Dhaka shipping priority.",
        returnPolicy: "Eligible for exchange within 7 days.",
        sizes: sizesArray,
        colors: ["Warm Maroon", "Ivory Gold"]
      };

      setProducts(prev => [newProduct, ...prev]);
      triggerAdminToast(`Successfully launched new SKU ID: ${newId}`);
    }

    // Reset fields
    setShowAddProductModal(false);
    setEditingProduct(null);
    setPSku("");
    setPName("");
    setPFabric("");
    setPWork("");
    setPCollection("");
    setPImage("");
    setPDescription("");
  };

  const handleDeleteProduct = (productId: string, productName: string) => {
    if (window.confirm(`Are you sure you want to permanently delete SKU: ${productId}?`)) {
      setProducts(prev => prev.filter(p => p.id !== productId));
      triggerAdminToast(`SKU ${productId} deleted from inventory archive.`);
    }
  };

  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName) return;

    if (editingCategory) {
      setCategories(prev => prev.map(c => {
        if (c.id === editingCategory.id) {
          return { ...c, name: catName, image: catImage || c.image };
        }
        return c;
      }));
      triggerAdminToast(`Category modified: ${catName}`);
    } else {
      const newCat: Category = {
        id: "cat-" + catName.toLowerCase().replace(/\s+/g, "-"),
        name: catName,
        image: catImage || "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=150&auto=format&fit=crop",
        count: 0
      };
      setCategories(prev => [...prev, newCat]);
      triggerAdminToast(`New Category ${catName} compiled successfully.`);
    }

    setCatName("");
    setCatImage("");
    setEditingCategory(null);
    setShowAddCategoryModal(false);
  };

  const handleCollectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collName) return;

    if (editingCollection) {
      setCollections(prev => prev.map(c => c === editingCollection ? collName : c));
      triggerAdminToast(`Collection renamed to: ${collName}`);
    } else {
      setCollections(prev => [...prev, collName]);
      triggerAdminToast(`New Collection Series registered: ${collName}`);
    }

    setCollName("");
    setEditingCollection(null);
    setShowAddCollectionModal(false);
  };

  const handleStockAdjust = (productId: string, sizeLabel: string, isIncrement: boolean) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const revisedSizes = p.sizes.map(s => {
          if (s.size === sizeLabel) {
            return { ...s, stock: isIncrement ? s.stock + 1 : Math.max(0, s.stock - 1) };
          }
          return s;
        });
        return { ...p, sizes: revisedSizes };
      }
      return p;
    }));
  };

  // Filter products list
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.collection.toLowerCase().includes(selectedCategory.toLowerCase()) || p.fabric.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 pt-1 font-sans animate-fadeIn">
      {/* Subtab Navigation header */}
      <div className="flex border-b border-neutral-200 pb-3 justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <div className="flex gap-1.5 bg-neutral-100 p-1 rounded-xl text-neutral-510 text-xs font-bold uppercase font-mono">
          <button 
            onClick={() => setActiveSubtab("products")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all ${activeSubtab === "products" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <Package className="w-3.5 h-3.5" /> Product Catalog
          </button>
          <button 
            onClick={() => setActiveSubtab("categories")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all ${activeSubtab === "categories" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <Grid className="w-3.5 h-3.5" /> App Categories
          </button>
          <button 
            onClick={() => setActiveSubtab("collections")}
            className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all ${activeSubtab === "collections" ? "bg-white text-neutral-900 shadow-sm" : "hover:text-black"}`}
          >
            <Layers className="w-3.5 h-3.5" /> Styled Series
          </button>
        </div>

        <div>
          {activeSubtab === "products" && (
            <button 
              onClick={() => { setEditingProduct(null); setShowAddProductModal(true); }}
              className="bg-[#C6A87C] text-neutral-950 font-black text-xs px-4 py-2.5 rounded-lg border border-[#BFA780] shadow hover:bg-neutral-900 hover:text-white transition-all uppercase tracking-wider font-mono flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Add Product SKU
            </button>
          )}

          {activeSubtab === "categories" && (
            <button 
              onClick={() => { setEditingCategory(null); setCatName(""); setShowAddCategoryModal(true); }}
              className="bg-[#C6A87C] text-neutral-950 font-black text-xs px-4 py-2.5 rounded-lg border border-[#BFA780] shadow hover:bg-neutral-900 hover:text-white transition-all uppercase tracking-wider font-mono flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> New Category
            </button>
          )}

          {activeSubtab === "collections" && (
            <button 
              onClick={() => { setEditingCollection(null); setCollName(""); setShowAddCollectionModal(true); }}
              className="bg-[#C6A87C] text-neutral-950 font-black text-xs px-4 py-2.5 rounded-lg border border-[#BFA780] shadow hover:bg-neutral-900 hover:text-white transition-all uppercase tracking-wider font-mono flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" /> Create Collection
            </button>
          )}
        </div>
      </div>

      {/* SUBTAB 1: PRODUCTS LIST */}
      {activeSubtab === "products" && (
        <div className="space-y-4">
          {/* Query Filter panel */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-white p-4 rounded-xl border border-neutral-200 shadow-sm">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
              <input 
                type="text"
                placeholder="Search SKU or Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-50 rounded-lg py-2 pl-9 pr-4 text-xs font-medium text-neutral-700 outline-none border border-neutral-200 focus:border-[#C6A87C] transition-all"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono text-neutral-400 uppercase">Collection:</span>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-neutral-50 rounded-lg p-2 text-xs font-semibold select-none border border-neutral-200 outline-none flex-1"
              >
                <option value="All">All Collections</option>
                {collections.map(col => (
                  <option key={col} value={col}>{col}</option>
                ))}
              </select>
            </div>

            <div className="text-right flex items-center justify-end text-[10px] text-neutral-400 font-mono font-semibold">
              Loaded: {filteredProducts.length} Premium SKUs
            </div>
          </div>

          {/* Master table of inventory items */}
          <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] font-mono uppercase font-bold text-neutral-500 tracking-wider">
                  <th className="p-3">SKU / Code</th>
                  <th className="p-3">Design Identity</th>
                  <th className="p-3">Weaving Spec</th>
                  <th className="p-3">Sizes Stock Allocations</th>
                  <th className="p-3">Retail Price</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-sans text-neutral-700">
                {filteredProducts.map((p) => {
                  return (
                    <tr key={p.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="p-3 font-mono font-bold text-[#C6A87C] select-all">{p.sku}</td>
                      <td className="p-3 flex items-center gap-2.5">
                        <div className="w-10 h-12 bg-neutral-100 rounded overflow-hidden shadow-sm shrink-0">
                          <img src={p.image} alt="SKU cover" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-bold text-neutral-900 line-clamp-1">{p.name}</p>
                          <span className="inline-block text-[8.5px] font-bold tracking-widest font-mono bg-[#C6A87C]/15 text-[#C6A87C] px-1.5 py-0.5 rounded mt-0.5 uppercase">
                            {p.badge || "Classic"}
                          </span>
                        </div>
                      </td>
                      <td className="p-3">
                        <p className="font-semibold text-neutral-800 text-[11px]">{p.fabric}</p>
                        <p className="text-[10px] text-neutral-400 truncate max-w-[150px]">{p.work}</p>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          {p.sizes.map(sz => (
                            <div key={sz.size} className="bg-neutral-100/65 border border-neutral-200 rounded p-1 flex flex-col items-center min-w-8 font-mono text-[9px]">
                              <span className="font-bold text-neutral-500">{sz.size}</span>
                              <span className={`font-black font-serif text-[11px] ${sz.stock < 5 ? "text-red-600 animate-pulse" : "text-neutral-850"}`}>{sz.stock}</span>
                              <div className="flex gap-1.5 mt-1 border-t border-neutral-200 pt-1.5">
                                <button onClick={() => handleStockAdjust(p.id, sz.size, false)} className="hover:text-red-500 font-bold">-</button>
                                <button onClick={() => handleStockAdjust(p.id, sz.size, true)} className="hover:text-emerald-500 font-bold">+</button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="p-3 font-serif font-black text-neutral-900">৳{p.price.toLocaleString()}</td>
                      <td className="p-3 text-right">
                        <div className="flex gap-1.5 justify-end">
                          <button 
                            onClick={() => openEditProduct(p)}
                            className="p-1 px-1.5 rounded bg-neutral-100 hover:bg-[#C6A87C]/20 hover:text-[#C6A87C] transition-colors"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(p.id, p.name)}
                            className="p-1 px-1.5 rounded bg-neutral-100 hover:bg-red-50 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 2: CATEGORIES LIST */}
      {activeSubtab === "categories" && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(c => (
            <div key={c.id} className="bg-white border border-neutral-200 rounded-xl p-4 flex gap-4 items-center shadow-sm relative group">
              <div className="w-12 h-12 rounded-lg bg-neutral-100 overflow-hidden shrink-0 shadow-sm">
                <img src={c.image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="font-serif font-bold text-xs text-neutral-900 uppercase tracking-wide">{c.name}</h4>
                <p className="text-[10px] text-neutral-550 font-mono mt-0.5">{c.count} Active SKUs</p>
              </div>
              <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                <button 
                  onClick={() => { setEditingCategory(c); setCatName(c.name); setCatImage(c.image); setShowAddCategoryModal(true); }}
                  className="p-1 rounded bg-neutral-50 hover:bg-[#C6A87C]/20 border border-neutral-100 text-[#C6A87C]"
                >
                  <Edit className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBTAB 3: COLLECTIONS LIST */}
      {activeSubtab === "collections" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {collections.map((coll, idx) => {
            const sizeCount = products.filter(p => p.collection === coll).length;
            return (
              <div key={idx} className="bg-white border border-neutral-200 rounded-xl p-4 flex justify-between items-center shadow-sm relative group">
                <div className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-full bg-[#C6A87C]/15 flex items-center justify-center text-[#C6A87C]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif font-black text-xs uppercase tracking-wider text-neutral-800">{coll}</h4>
                    <p className="text-[10px] text-neutral-400 font-mono mt-0.5">Seeded: {sizeCount} products assigned</p>
                  </div>
                </div>

                <div className="flex gap-1">
                  <button 
                    onClick={() => { setEditingCollection(coll); setCollName(coll); setShowAddCollectionModal(true); }}
                    className="p-1 px-2.5 rounded bg-neutral-50 hover:bg-[#C6A87C]/20 text-xs font-mono font-bold text-[#C6A87C] border border-neutral-200"
                  >
                    Edit Title
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ⚠️ MODAL PANEL: ADD/EDIT FOR PRODUCTS */}
      {showAddProductModal && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4 animate-fadeIn backdrop-blur-sm">
          <div className="bg-white border border-neutral-200 max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-center border-b border-neutral-200 pb-3">
              <h3 className="font-serif font-extrabold uppercase text-neutral-900 tracking-wider">
                {editingProduct ? `Edit product SKU: ${pSku}` : "Launch New Wardrobe SKU"}
              </h3>
              <button onClick={() => setShowAddProductModal(false)} className="text-neutral-400 hover:text-neutral-900 font-black">✕</button>
            </div>

            <form onSubmit={handleProductSubmit} className="space-y-4 text-xs font-sans text-neutral-700">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] text-[#C6A87C] font-bold uppercase tracking-widest mb-1 font-mono">Unique SKU ID *</label>
                  <input 
                    type="text" 
                    required
                    disabled={!!editingProduct}
                    value={pSku}
                    onChange={(e) => setPSku(e.target.value.toUpperCase().replace(/\s+/g, ""))}
                    className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-200 focus:border-[#C6A87C] font-mono font-bold"
                    placeholder="e.g. VR-PAN-015"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-[#C6A87C] font-bold uppercase tracking-widest mb-1 font-mono">Product Name *</label>
                  <input 
                    type="text" 
                    required
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-200 focus:border-[#C6A87C]"
                    placeholder="e.g. Moghal Katan Sherwani Purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[9px] text-neutral-500 font-bold uppercase mb-1 font-mono">Price (BDT) *</label>
                  <input 
                    type="number" 
                    required
                    value={pPrice}
                    onChange={(e) => setPPrice(Number(e.target.value))}
                    className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-200 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-neutral-500 font-bold uppercase mb-1 font-mono">App Collection Series</label>
                  <select 
                    value={pCollection}
                    onChange={(e) => setPCollection(e.target.value)}
                    className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-200 font-semibold"
                  >
                    <option value="">Choose Active Collection</option>
                    {collections.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] text-neutral-500 font-bold uppercase mb-1 font-mono">Custom Badge Tag</label>
                  <select 
                    value={pBadge}
                    onChange={(e) => setPBadge(e.target.value as any)}
                    className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-200 font-semibold text-neutral-700"
                  >
                    <option value="">No Badge</option>
                    <option value="New">New Arrival</option>
                    <option value="Limited Stock">Limited Stock</option>
                    <option value="Eid Collection">Eid Special</option>
                    <option value="Wedding Collection">Wedding Sherwani</option>
                    <option value="New Arrival">Traditional</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] text-neutral-500 font-bold uppercase mb-1 font-mono">Fabric Core details</label>
                  <input 
                    type="text" 
                    value={pFabric}
                    onChange={(e) => setPFabric(e.target.value)}
                    className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-200"
                    placeholder="e.g. Viscose Irish Linen"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-neutral-500 font-bold uppercase mb-1 font-mono">Embroidery / Karukaj detailing</label>
                  <input 
                    type="text" 
                    value={pWork}
                    onChange={(e) => setPWork(e.target.value)}
                    className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-200"
                    placeholder="e.g. Traditional hand-anchored pearl borders"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] text-neutral-500 font-bold uppercase mb-1 font-mono">Primary Image URL</label>
                  <input 
                    type="text" 
                    value={pImage}
                    onChange={(e) => setPImage(e.target.value)}
                    className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-200 font-mono"
                    placeholder="https://images.unsplash.com/photo-..."
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-neutral-500 font-bold uppercase mb-1 font-mono">Occasion Context</label>
                  <input 
                    type="text" 
                    value={pOccasion}
                    onChange={(e) => setPOccasion(e.target.value)}
                    className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-200"
                    placeholder="e.g. Eid Morning Prayers, Royal Reception"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] text-neutral-500 font-bold uppercase mb-1 font-mono">Luxurious Brand Description</label>
                <textarea 
                  value={pDescription}
                  onChange={(e) => setPDescription(e.target.value)}
                  className="bg-neutral-50 rounded-lg p-2.5 w-full outline-none border border-neutral-200 h-16 resize-none"
                  placeholder="Draft traditional, details-rich product summaries here..."
                />
              </div>

              {/* Size-wise stock allocations block */}
              <div className="p-4 bg-neutral-50 rounded-xl space-y-2 border border-neutral-200">
                <span className="text-[9px] font-bold text-[#C6A87C] uppercase tracking-widest block font-mono">Size wise Units stock allocation</span>
                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <span className="text-[10px] text-neutral-400 block mb-0.5 font-bold font-mono">Size M</span>
                    <input type="number" value={pStockM} onChange={(e) => setPStockM(Number(e.target.value))} className="bg-white p-2 text-center rounded w-full border border-neutral-200 font-mono font-bold text-neutral-800" />
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 block mb-0.5 font-bold font-mono">Size L</span>
                    <input type="number" value={pStockL} onChange={(e) => setPStockL(Number(e.target.value))} className="bg-white p-2 text-center rounded w-full border border-neutral-200 font-mono font-bold text-neutral-800" />
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 block mb-0.5 font-bold font-mono">Size XL</span>
                    <input type="number" value={pStockXL} onChange={(e) => setPStockXL(Number(e.target.value))} className="bg-white p-2 text-center rounded w-full border border-neutral-200 font-mono font-bold text-neutral-800" />
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 block mb-0.5 font-bold font-mono">Size XXL</span>
                    <input type="number" value={pStockXXL} onChange={(e) => setPStockXXL(Number(e.target.value))} className="bg-white p-2 text-center rounded w-full border border-neutral-200 font-mono font-bold text-neutral-800" />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-[#C6A87C] text-neutral-950 font-black uppercase py-3.5 rounded-lg text-xs border border-[#BFA780] shadow hover:bg-neutral-950 hover:text-white transition-all tracking-wider font-mono"
                >
                  {editingProduct ? "Update SKU details" : "Publish to store channels"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD/EDIT CATEGORY */}
      {showAddCategoryModal && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4 animate-fadeIn backdrop-blur-sm">
          <div className="bg-white border border-neutral-200 max-w-sm w-full rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-serif font-extrabold uppercase text-neutral-900">{editingCategory ? "Edit Category Meta" : "New App Category"}</h3>
            <form onSubmit={handleCategorySubmit} className="space-y-3.5 text-xs text-neutral-700">
              <div>
                <label className="block text-[9.5px] text-neutral-400 font-bold uppercase mb-1 font-mono">Category Title *</label>
                <input type="text" required value={catName} onChange={(e) => setCatName(e.target.value)} className="bg-neutral-50 p-2.5 rounded-lg w-full border border-neutral-200 outline-none" />
              </div>
              <div>
                <label className="block text-[9.5px] text-neutral-400 font-bold uppercase mb-1 font-mono">Category Cover URL</label>
                <input type="text" value={catImage} onChange={(e) => setCatImage(e.target.value)} className="bg-neutral-50 p-2.5 rounded-lg w-full border border-neutral-200 outline-none font-mono" placeholder="https://..." />
              </div>
              <button type="submit" className="w-full bg-[#C6A87C] text-black font-bold py-3.5 rounded-lg uppercase">Apply changes</button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD/EDIT COLLECTION */}
      {showAddCollectionModal && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center z-50 p-4 animate-fadeIn backdrop-blur-sm">
          <div className="bg-white border border-neutral-200 max-w-sm w-full rounded-2xl p-5 space-y-4 shadow-xl">
            <h3 className="font-serif font-extrabold uppercase text-neutral-900">{editingCollection ? "Rename Collection" : "New Styling Series"}</h3>
            <form onSubmit={handleCollectionSubmit} className="space-y-3.5 text-xs text-neutral-700">
              <div>
                <label className="block text-[9.5px] text-neutral-400 font-bold uppercase mb-1 font-mono">Collection Name *</label>
                <input type="text" required value={collName} onChange={(e) => setCollName(e.target.value)} className="bg-neutral-50 p-2.5 rounded-lg w-full border border-neutral-200 outline-none" />
              </div>
              <button type="submit" className="w-full bg-[#C6A87C] text-black font-bold py-3.5 rounded-lg uppercase">Publish Series</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
