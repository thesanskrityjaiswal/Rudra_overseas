import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  FolderPlus,
  ImagePlus,
  KeyRound,
  LogOut,
  Package,
  Pencil,
  Plus,
  Search,
  Star,
  Tags,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { ResilientImage } from '../components/ResilientImage';
import { useCatalog } from '../context/CatalogContext';
import { FABRIC_MATERIALS, IMAGES } from '../data/company';
import { ProductItem } from '../data/products';

type AdminTab = 'products' | 'categories' | 'account';

interface ToastState {
  type: 'success' | 'error';
  message: string;
}

interface ProductFormState {
  id: string | null;
  name: string;
  category: string;
  primaryFabric: string;
  availableFabrics: string[];
  description: string;
  fabricNote: string;
  dimensionNote: string;
  image: string;
  featured: boolean;
}

const FABRIC_NAMES = FABRIC_MATERIALS.map((f) => f.name);

function createEmptyProductForm(defaultCategory: string): ProductFormState {
  return {
    id: null,
    name: '',
    category: defaultCategory || 'Jute Bags',
    primaryFabric: 'Cotton',
    availableFabrics: ['Cotton'],
    description: '',
    fabricNote: '100% AZO & PCP Free',
    dimensionNote: '',
    image: '',
    featured: false,
  };
}

function productToForm(product: ProductItem): ProductFormState {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    primaryFabric: product.primaryFabric,
    availableFabrics:
      product.availableFabrics?.length > 0 ? product.availableFabrics : [product.primaryFabric],
    description: product.description,
    fabricNote: product.fabricNote,
    dimensionNote: product.dimensionNote ?? '',
    image: product.image,
    featured: Boolean(product.featured),
  };
}

export const Admin: React.FC = () => {
  const { categories, products, applyCatalog, refreshCatalog } = useCatalog();

  // Auth & setup state (token stays strictly in React memory)
  const [authChecking, setAuthChecking] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [adminUsername, setAdminUsername] = useState<string>('');

  // Setup / Login form state
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [setupConfirmPassword, setSetupConfirmPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [toast, setToast] = useState<ToastState | null>(null);

  // Products tab state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [productForm, setProductForm] = useState<ProductFormState>(() =>
    createEmptyProductForm(categories[0] ?? 'Jute Bags')
  );
  const [showUrlField, setShowUrlField] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);
  const [productFormError, setProductFormError] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Delete product confirmation modal
  const [productToDelete, setProductToDelete] = useState<ProductItem | null>(null);
  const [deletingProduct, setDeletingProduct] = useState(false);

  // Categories tab state
  const [newCategoryName, setNewCategoryName] = useState('');
  const [addingCategory, setAddingCategory] = useState(false);
  const [renamingCategory, setRenamingCategory] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [savingRename, setSavingRename] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<{
    name: string;
    count: number;
  } | null>(null);
  const [deletingCategory, setDeletingCategory] = useState(false);

  // Account / credentials tab state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showAccountPasswords, setShowAccountPasswords] = useState(false);
  const [savingCredentials, setSavingCredentials] = useState(false);
  const [credentialsError, setCredentialsError] = useState('');

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Check setup status & restore persistent signed-in session cookie automatically
  useEffect(() => {
    let active = true;
    const bootstrapSession = async () => {
      try {
        const [statusRes, meRes] = await Promise.all([
          fetch('/api/admin/status', { cache: 'no-store', credentials: 'include' }),
          fetch('/api/admin/me', { cache: 'no-store', credentials: 'include' }),
        ]);

        if (!statusRes.ok) throw new Error('status failed');
        const statusData = await statusRes.json();
        if (active) {
          setConfigured(Boolean(statusData.configured));
        }

        if (meRes.ok) {
          const meData = await meRes.json();
          if (active && meData.username) {
            setToken('cookie-session');
            setAdminUsername(meData.username);
            await refreshCatalog();
          }
        }
      } catch {
        if (active) {
          setAuthError('Could not reach the server. Please refresh the page.');
        }
      } finally {
        if (active) setAuthChecking(false);
      }
    };
    bootstrapSession();
    return () => {
      active = false;
    };
  }, []);

  const authHeaders = () => ({
    'Content-Type': 'application/json',
    ...(token && token !== 'cookie-session' ? { Authorization: `Bearer ${token}` } : {}),
  });

  const handleUnauthorized = () => {
    setToken(null);
    setAdminUsername('');
    setAuthError('Please sign in again to continue.');
  };

  const handleFirstRunSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (loginUsername.trim().length < 3) {
      setAuthError('Please pick a username with at least 3 characters.');
      return;
    }
    if (loginPassword.length < 6) {
      setAuthError('Please pick a password with at least 6 characters.');
      return;
    }
    if (loginPassword !== setupConfirmPassword) {
      setAuthError('Passwords do not match. Please type the same password twice.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Could not create admin account.');
        return;
      }
      setConfigured(true);
      setToken(data.token);
      setAdminUsername(data.username);
      setLoginPassword('');
      setSetupConfirmPassword('');
      await refreshCatalog();
      showToast('success', 'Welcome! Your admin account is ready.');
    } catch {
      setAuthError('Network error. Please try again.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!loginUsername.trim() || !loginPassword) {
      setAuthError('Please enter your username and password.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Incorrect username or password.');
        return;
      }
      setToken(data.token);
      setAdminUsername(data.username);
      setLoginPassword('');
      await refreshCatalog();
      showToast('success', `Signed in as ${data.username}.`);
    } catch {
      setAuthError('Network error. Please try again.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(),
      });
    } catch {
      // Clear local session regardless
    }
    setToken(null);
    setAdminUsername('');
    setLoginPassword('');
    setActiveTab('products');
    setAuthError('');
  };

  // Filtered product list
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat = filterCategory === 'All' || p.category === filterCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.primaryFabric.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [products, searchQuery, filterCategory]);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of categories) {
      map.set(c, products.filter((p) => p.category === c).length);
    }
    return map;
  }, [categories, products]);

  // Open product modal
  const openAddProductModal = () => {
    const defaultCat =
      filterCategory !== 'All' ? filterCategory : categories[0] ?? 'Jute Bags';
    setProductForm(createEmptyProductForm(defaultCat));
    setProductFormError('');
    setShowUrlField(false);
    setProductModalOpen(true);
  };

  const openEditProductModal = (product: ProductItem) => {
    setProductForm(productToForm(product));
    setProductFormError('');
    setShowUrlField(false);
    setProductModalOpen(true);
  };

  const handleImageFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setProductFormError('Please select a photo file (JPG, PNG, WEBP, or GIF).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setProductFormError('Photo is too large. Please choose an image smaller than 5 MB.');
      return;
    }

    setProductFormError('');
    setUploadingImage(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Could not read file.'));
        reader.readAsDataURL(file);
      });

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(),
        body: JSON.stringify({ dataUrl }),
      });

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        setProductFormError(data.error || 'Could not upload photo.');
        return;
      }

      setProductForm((prev) => ({ ...prev, image: data.url }));
      showToast('success', 'Photo uploaded! Remember to click Save Product.');
    } catch {
      setProductFormError('Could not upload photo. Please try again.');
    } finally {
      setUploadingImage(false);
    }
  };

  const toggleAvailableFabric = (fabricName: string) => {
    setProductForm((prev) => {
      const exists = prev.availableFabrics.includes(fabricName);
      if (exists && fabricName === prev.primaryFabric) {
        return prev;
      }
      return {
        ...prev,
        availableFabrics: exists
          ? prev.availableFabrics.filter((f) => f !== fabricName)
          : [...prev.availableFabrics, fabricName],
      };
    });
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setProductFormError('');

    if (productForm.name.trim().length < 2) {
      setProductFormError('Please enter a product name.');
      return;
    }
    if (!productForm.image.trim()) {
      setProductFormError('Please upload a product photo first.');
      return;
    }

    setSavingProduct(true);
    try {
      const isEditing = Boolean(productForm.id);
      const url = isEditing
        ? `/api/admin/products/${encodeURIComponent(productForm.id!)}`
        : '/api/admin/products';

      const res = await fetch(url, {
        method: isEditing ? 'PATCH' : 'POST',
        credentials: 'include',
        headers: authHeaders(),
        body: JSON.stringify({
          name: productForm.name.trim(),
          category: productForm.category,
          primaryFabric: productForm.primaryFabric,
          availableFabrics: productForm.availableFabrics,
          description:
            productForm.description.trim() ||
            `Signature ${productForm.category.toLowerCase()} from Rudra Overseas.`,
          fabricNote: productForm.fabricNote.trim() || '100% AZO & PCP Free',
          dimensionNote: productForm.dimensionNote.trim(),
          image: productForm.image.trim(),
          featured: productForm.featured,
        }),
      });

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        setProductFormError(data.error || 'Could not save product.');
        return;
      }

      if (data.catalog) {
        applyCatalog(data.catalog.categories, data.catalog.products);
      } else {
        await refreshCatalog();
      }
      setProductModalOpen(false);
      showToast(
        'success',
        isEditing
          ? 'Product updated! Changes are now live on your website.'
          : 'New product added! It is now live on your website.'
      );
    } catch {
      setProductFormError('Could not save product. Please try again.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async () => {
    if (!productToDelete) return;
    setDeletingProduct(true);
    try {
      const res = await fetch(
        `/api/admin/products/${encodeURIComponent(productToDelete.id)}`,
        {
          method: 'DELETE',
          credentials: 'include',
          headers: authHeaders(),
        }
      );
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        showToast('error', data.error || 'Could not delete product.');
        return;
      }
      if (data.catalog) {
        applyCatalog(data.catalog.categories, data.catalog.products);
      } else {
        await refreshCatalog();
      }
      setProductToDelete(null);
      showToast('success', 'Product deleted from your website.');
    } catch {
      showToast('error', 'Could not delete product. Please try again.');
    } finally {
      setDeletingProduct(false);
    }
  };

  // Category actions
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newCategoryName.trim();
    if (clean.length < 2) {
      showToast('error', 'Please enter a category name (at least 2 letters).');
      return;
    }

    setAddingCategory(true);
    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(),
        body: JSON.stringify({ name: clean }),
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        showToast('error', data.error || 'Could not add category.');
        return;
      }
      applyCatalog(data.categories, data.products);
      setNewCategoryName('');
      showToast('success', `Category "${clean}" added! You can now add products to it.`);
    } catch {
      showToast('error', 'Could not add category. Please try again.');
    } finally {
      setAddingCategory(false);
    }
  };

  const handleRenameCategory = async (oldName: string) => {
    const clean = renameValue.trim();
    if (clean.length < 2) {
      showToast('error', 'Category name must be at least 2 characters.');
      return;
    }
    if (clean === oldName) {
      setRenamingCategory(null);
      return;
    }

    setSavingRename(true);
    try {
      const res = await fetch(
        `/api/admin/categories/${encodeURIComponent(oldName)}`,
        {
          method: 'PATCH',
          credentials: 'include',
          headers: authHeaders(),
          body: JSON.stringify({ name: clean }),
        }
      );
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        showToast('error', data.error || 'Could not rename category.');
        return;
      }
      applyCatalog(data.categories, data.products);
      if (filterCategory === oldName) setFilterCategory(clean);
      setRenamingCategory(null);
      showToast('success', `Renamed "${oldName}" to "${clean}".`);
    } catch {
      showToast('error', 'Could not rename category. Please try again.');
    } finally {
      setSavingRename(false);
    }
  };

  const handleConfirmDeleteCategory = async (deleteProducts: boolean) => {
    if (!categoryToDelete) return;
    setDeletingCategory(true);
    try {
      const res = await fetch(
        `/api/admin/categories/${encodeURIComponent(categoryToDelete.name)}${
          deleteProducts ? '?deleteProducts=true' : ''
        }`,
        {
          method: 'DELETE',
          credentials: 'include',
          headers: authHeaders(),
        }
      );
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        showToast('error', data.error || 'Could not delete category.');
        return;
      }
      applyCatalog(data.categories, data.products);
      if (filterCategory === categoryToDelete.name) setFilterCategory('All');
      setCategoryToDelete(null);
      showToast('success', `Category "${categoryToDelete.name}" deleted.`);
    } catch {
      showToast('error', 'Could not delete category. Please try again.');
    } finally {
      setDeletingCategory(false);
    }
  };

  // Change username / password
  const handleSaveCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredentialsError('');

    if (!currentPassword) {
      setCredentialsError('Please enter your current password to confirm changes.');
      return;
    }
    if (!newUsername.trim() && !newPassword) {
      setCredentialsError('Please type a new username or a new password.');
      return;
    }
    if (newPassword && newPassword.length < 6) {
      setCredentialsError('New password must be at least 6 characters long.');
      return;
    }
    if (newPassword && newPassword !== confirmNewPassword) {
      setCredentialsError('New passwords do not match. Please type them again.');
      return;
    }

    setSavingCredentials(true);
    try {
      const res = await fetch('/api/admin/credentials', {
        method: 'PATCH',
        credentials: 'include',
        headers: authHeaders(),
        body: JSON.stringify({
          currentPassword,
          newUsername: newUsername.trim(),
          newPassword,
        }),
      });
      if (res.status === 401) {
        const errData = await res.json().catch(() => ({}));
        setCredentialsError(errData.error || 'Your current password is incorrect.');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setCredentialsError(data.error || 'Could not update login details.');
        return;
      }

      setToken(data.token);
      setAdminUsername(data.username);
      setCurrentPassword('');
      setNewUsername('');
      setNewPassword('');
      setConfirmNewPassword('');
      showToast('success', 'Your username / password has been updated!');
    } catch {
      setCredentialsError('Could not update login details. Please try again.');
    } finally {
      setSavingCredentials(false);
    }
  };

  // Loading Screen
  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#EDE6D8] flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <BrandLogo size="md" />
          <p className="text-sm font-bold text-[#29231E]">Opening Admin Panel...</p>
        </div>
      </div>
    );
  }

  // First-Run Setup OR Sign-In Screen
  if (!token) {
    return (
      <div className="min-h-screen bg-[#EDE6D8] flex flex-col justify-between">
        <header className="bg-[#FAF5EC] border-b border-[#C8B89E] px-4 sm:px-6 py-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
            <Link to="/" aria-label="Back to website">
              <BrandLogo size="sm" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 min-h-[40px] px-3.5 text-xs font-bold uppercase tracking-wider text-[#6E0D0D] hover:bg-[#EDE6D8] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Website</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md bg-[#FAF5EC] border border-[#B3965E] p-6 sm:p-8 shadow-[0_18px_40px_-16px_rgba(28,25,23,0.18)] space-y-6">
            <div className="space-y-2 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6E0D0D]">
                {configured ? 'Admin Panel' : 'First-Time Setup'}
              </p>
              <h1 className="font-serif text-3xl font-bold text-[#0F0D0C]">
                {configured ? 'Admin Sign In' : 'Create Admin Login'}
              </h1>
              <p className="text-sm font-semibold text-[#29231E] leading-relaxed">
                {configured
                  ? 'Enter your username and password to manage products, photos, and categories.'
                  : 'Choose your first username and password. You can easily change them anytime after signing in.'}
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 bg-[#6E0D0D]/10 border border-[#6E0D0D]/40 text-[#6E0D0D] text-xs font-bold"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form
              onSubmit={configured ? handleLogin : handleFirstRunSetup}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-username"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                >
                  Username
                </label>
                <input
                  id="admin-username"
                  type="text"
                  autoComplete="username"
                  required
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  placeholder={configured ? 'Enter username' : 'Example: admin'}
                  className="w-full px-3.5 py-3 min-h-[46px] text-sm font-semibold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showLoginPassword ? 'text' : 'password'}
                    autoComplete={configured ? 'current-password' : 'new-password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder={
                      configured ? 'Enter password' : 'At least 6 characters'
                    }
                    className="w-full pl-3.5 pr-11 py-3 min-h-[46px] text-sm font-semibold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((p) => !p)}
                    aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center text-[#29231E] hover:text-[#6E0D0D] cursor-pointer"
                  >
                    {showLoginPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {!configured && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="admin-confirm-password"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                  >
                    Type Password Again
                  </label>
                  <input
                    id="admin-confirm-password"
                    type={showLoginPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={setupConfirmPassword}
                    onChange={(e) => setSetupConfirmPassword(e.target.value)}
                    placeholder="Repeat your password"
                    className="w-full px-3.5 py-3 min-h-[46px] text-sm font-semibold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full min-h-[48px] px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {authSubmitting
                  ? 'Please wait...'
                  : configured
                    ? 'Sign In to Admin Panel'
                    : 'Create Account & Open Panel'}
              </button>
            </form>

            {!configured && (
              <p className="text-xs font-semibold text-[#29231E] text-center border-t border-[#C8B89E]/70 pt-4">
                Tip: Share this username and password only with trusted staff. You can change both anytime in the <strong>Username &amp; Password</strong> tab.
              </p>
            )}
          </div>
        </main>
      </div>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-[#EDE6D8] flex flex-col">
      {/* Clean Admin Top Bar */}
      <header className="sticky top-0 z-40 bg-[#211C19] text-white border-b border-[#B3965E]/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-15 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <BrandLogo size="sm" inverted />
            <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.18em] text-[#FFE8B8] border-l border-[#FFE8B8]/40 pl-3 whitespace-nowrap">
              Admin Panel
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <Link
              to="/products"
              className="inline-flex items-center gap-1 sm:gap-1.5 min-h-[38px] sm:min-h-[40px] px-2.5 sm:px-4 text-[11px] sm:text-xs font-bold uppercase tracking-wider border border-[#FFE8B8]/60 text-[#FFE8B8] hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">View Website</span>
              <span className="sm:hidden">Site</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 sm:gap-1.5 min-h-[38px] sm:min-h-[40px] px-2.5 sm:px-4 text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] transition-colors whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Sign Out</span>
              <span className="sm:hidden">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Friendly Toast Banner */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-4 inset-x-3 sm:left-auto sm:right-5 sm:bottom-5 z-[60] max-w-md flex items-center gap-3 px-4 py-3.5 shadow-xl border ${
            toast.type === 'success'
              ? 'bg-[#211C19] text-white border-[#B3965E]'
              : 'bg-[#6E0D0D] text-white border-white/30'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-[#FFE8B8] shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-white shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-bold flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Close message"
            className="text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Simple Welcome & 3-Tab Switcher */}
      <div className="bg-[#FAF5EC] border-b border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-0 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6E0D0D]">
                Signed in as {adminUsername}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F0D0C]">
                Manage Your Website
              </h1>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#29231E] tabular-nums">
              {products.length} Products · {categories.length} Categories
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Admin Sections"
            className="grid grid-cols-3 sm:flex sm:items-center gap-1 sm:gap-2"
          >
            {[
              { id: 'products' as AdminTab, label: 'Products & Photos', mobileLabel: 'Products', Icon: Package },
              { id: 'categories' as AdminTab, label: 'Categories', mobileLabel: 'Categories', Icon: Tags },
              { id: 'account' as AdminTab, label: 'Username & Password', mobileLabel: 'Login', Icon: KeyRound },
            ].map(({ id, label, mobileLabel, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(id)}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 sm:px-5 py-3 sm:py-3.5 min-h-[56px] sm:min-h-[48px] text-[11px] sm:text-sm font-bold border-b-3 transition-colors sm:whitespace-nowrap cursor-pointer text-center ${
                    active
                      ? 'border-[#6E0D0D] text-[#6E0D0D] bg-[#EDE6D8]/60'
                      : 'border-transparent text-[#29231E] hover:text-[#6E0D0D] hover:bg-[#EDE6D8]/30'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="sm:hidden leading-tight">{mobileLabel}</span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* TAB 1: PRODUCTS & PHOTOS */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            {/* Simple Action Bar */}
            <div className="bg-[#FAF5EC] border border-[#C8B89E] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 max-w-2xl">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#29231E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Find a product..."
                    aria-label="Search products"
                    className="w-full pl-9 pr-3 py-2.5 min-h-[44px] text-sm font-semibold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                  />
                </div>

                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  aria-label="Filter by category"
                  className="w-full px-3 py-2.5 min-h-[44px] text-sm font-bold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D] cursor-pointer"
                >
                  <option value="All">All Categories ({products.length})</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat} ({categoryCounts.get(cat) ?? 0})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={openAddProductModal}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={2.5} />
                <span>Add New Product</span>
              </button>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-[#FAF5EC] border border-[#C8B89E] p-10 text-center space-y-4">
                <p className="font-serif text-2xl font-bold text-[#0F0D0C]">
                  No products found
                </p>
                <p className="text-sm font-semibold text-[#29231E]">
                  Try another search or click below to add a product here.
                </p>
                <button
                  type="button"
                  onClick={openAddProductModal}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="bg-[#FAF5EC] border border-[#C8B89E] flex flex-col justify-between overflow-hidden shadow-xs"
                  >
                    <div className="relative aspect-[4/3] bg-[#F5EFE3] p-1.5 sm:p-2">
                      <ResilientImage
                        src={product.image}
                        fallbackSrc={product.fallbackImage || IMAGES.scarvesApparel}
                        alt={product.name}
                        className="w-full h-full object-contain"
                        containerClassName="w-full h-full"
                      />
                      {product.featured && (
                        <span
                          title="Shown on Homepage"
                          className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 bg-[#6E0D0D] text-[#FFE8B8] text-[9px] sm:text-[10px] font-bold uppercase tracking-wider"
                        >
                          <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#FFE8B8]" />
                          <span className="hidden min-[380px]:inline">Home</span>
                          <span className="hidden sm:inline">page</span>
                        </span>
                      )}
                    </div>

                    <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col justify-between gap-2.5 sm:gap-3 border-t border-[#C8B89E]/70">
                      <div className="space-y-0.5 sm:space-y-1 min-w-0">
                        <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#6E0D0D] truncate">
                          {product.category}
                        </p>
                        <h3 className="font-serif text-[15px] sm:text-lg font-bold text-[#0F0D0C] leading-snug line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-[11px] sm:text-xs font-semibold text-[#29231E] truncate">
                          Fabric: {product.primaryFabric}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-2 border-t border-[#C8B89E]/55">
                        <button
                          type="button"
                          onClick={() => openEditProductModal(product)}
                          className="inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[40px] px-1.5 sm:px-2 text-[11px] sm:text-xs font-bold bg-[#EDE6D8] text-[#0F0D0C] hover:bg-[#6E0D0D] hover:text-white transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5 shrink-0" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setProductToDelete(product)}
                          className="inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[40px] px-1.5 sm:px-2 text-[11px] sm:text-xs font-bold border border-[#6E0D0D]/40 text-[#6E0D0D] hover:bg-[#6E0D0D] hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CATEGORIES */}
        {activeTab === 'categories' && (
          <div className="max-w-3xl space-y-6">
            <form
              onSubmit={handleAddCategory}
              className="bg-[#FAF5EC] border border-[#B3965E] p-5 sm:p-6 space-y-3"
            >
              <div className="flex items-center gap-2 text-[#6E0D0D]">
                <FolderPlus className="w-5 h-5" />
                <h2 className="font-serif text-2xl font-bold text-[#0F0D0C]">
                  Add a New Category
                </h2>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#29231E]">
                Example: Winter Stoles, Silk Dupattas, Table Linen, Cushion Covers
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Type category name here..."
                  aria-label="New category name"
                  className="flex-1 px-3.5 py-3 min-h-[46px] text-sm font-semibold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                />
                <button
                  type="submit"
                  disabled={addingCategory}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] disabled:opacity-60 whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{addingCategory ? 'Adding...' : 'Add Category'}</span>
                </button>
              </div>
            </form>

            <div className="bg-[#FAF5EC] border border-[#C8B89E] divide-y divide-[#C8B89E]/75">
              {categories.map((cat) => {
                const count = categoryCounts.get(cat) ?? 0;
                const isRenaming = renamingCategory === cat;

                return (
                  <div
                    key={cat}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    {isRenaming ? (
                      <div className="flex-1 flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={renameValue}
                          onChange={(e) => setRenameValue(e.target.value)}
                          autoFocus
                          aria-label={`New name for ${cat}`}
                          className="flex-1 px-3 py-2 min-h-[42px] text-sm font-bold bg-[#EDE6D8]/60 border border-[#6E0D0D] text-[#0F0D0C] focus:outline-none"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            disabled={savingRename}
                            onClick={() => handleRenameCategory(cat)}
                            className="min-h-[42px] px-4 text-xs font-bold uppercase tracking-wider bg-[#6E0D0D] text-white cursor-pointer"
                          >
                            {savingRename ? 'Saving...' : 'Save'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setRenamingCategory(null)}
                            className="min-h-[42px] px-4 text-xs font-bold uppercase tracking-wider border border-[#C8B89E] text-[#0F0D0C] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="min-w-0">
                          <h3 className="font-serif text-xl font-bold text-[#0F0D0C]">
                            {cat}
                          </h3>
                          <p className="text-xs font-semibold text-[#29231E] tabular-nums">
                            {count} {count === 1 ? 'product' : 'products'} inside
                          </p>
                        </div>

                        <div className="grid grid-cols-3 sm:flex items-center gap-2 w-full sm:w-auto shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setFilterCategory(cat);
                              setActiveTab('products');
                            }}
                            className="inline-flex items-center justify-center min-h-[42px] px-2 sm:px-3 text-xs font-bold text-[#6E0D0D] bg-[#FAF5EC] border border-[#C8B89E] sm:border-transparent sm:bg-transparent hover:underline cursor-pointer whitespace-nowrap"
                          >
                            View
                            <span className="hidden sm:inline">&nbsp;Items</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setRenamingCategory(cat);
                              setRenameValue(cat);
                            }}
                            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-2 sm:px-3.5 text-xs font-bold bg-[#EDE6D8] text-[#0F0D0C] hover:bg-[#6E0D0D] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Pencil className="w-3.5 h-3.5 shrink-0" />
                            <span>Rename</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setCategoryToDelete({ name: cat, count })}
                            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-2 sm:px-3.5 text-xs font-bold border border-[#6E0D0D]/40 text-[#6E0D0D] hover:bg-[#6E0D0D] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Trash2 className="w-3.5 h-3.5 shrink-0" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: USERNAME & PASSWORD */}
        {activeTab === 'account' && (
          <div className="max-w-xl space-y-6">
            <div className="bg-[#FAF5EC] border border-[#B3965E] p-5 sm:p-8 space-y-5">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6E0D0D]">
                  Login Settings
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F0D0C]">
                  Change Username &amp; Password
                </h2>
                <p className="text-sm font-semibold text-[#29231E]">
                  Current username: <strong className="text-[#0F0D0C]">{adminUsername}</strong>
                </p>
              </div>

              <form onSubmit={handleSaveCredentials} className="space-y-4">
                  {credentialsError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 bg-[#6E0D0D]/10 border border-[#6E0D0D]/40 text-[#6E0D0D] text-xs font-bold"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{credentialsError}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label
                      htmlFor="current-password"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                    >
                      Current Password (Required)
                    </label>
                    <input
                      id="current-password"
                      type={showAccountPasswords ? 'text' : 'password'}
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter your current password"
                      className="w-full px-3.5 py-3 min-h-[46px] text-sm font-semibold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                    />
                  </div>

                  <div className="pt-3 border-t border-[#C8B89E]/75 space-y-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="new-username"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                      >
                        New Username (Optional)
                      </label>
                      <input
                        id="new-username"
                        type="text"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        placeholder="Leave blank to keep current username"
                        className="w-full px-3.5 py-3 min-h-[46px] text-sm font-semibold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="new-password"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                      >
                        New Password (Optional)
                      </label>
                      <input
                        id="new-password"
                        type={showAccountPasswords ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="At least 6 characters (leave blank to keep)"
                        className="w-full px-3.5 py-3 min-h-[46px] text-sm font-semibold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                      />
                    </div>

                    {newPassword && (
                      <div className="space-y-1.5">
                        <label
                          htmlFor="confirm-new-password"
                          className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                        >
                          Confirm New Password
                        </label>
                        <input
                          id="confirm-new-password"
                          type={showAccountPasswords ? 'text' : 'password'}
                          value={confirmNewPassword}
                          onChange={(e) => setConfirmNewPassword(e.target.value)}
                          placeholder="Type new password again"
                          className="w-full px-3.5 py-3 min-h-[46px] text-sm font-semibold bg-[#EDE6D8]/50 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                        />
                      </div>
                    )}

                    <label className="inline-flex items-center gap-2 text-xs font-bold text-[#29231E] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showAccountPasswords}
                        onChange={(e) => setShowAccountPasswords(e.target.checked)}
                        className="w-4 h-4 accent-[#6E0D0D]"
                      />
                      <span>Show passwords while typing</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={savingCredentials}
                    className="w-full min-h-[48px] px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {savingCredentials ? 'Saving...' : 'Save New Username & Password'}
                  </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* ADD / EDIT PRODUCT MODAL */}
      {productModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={productForm.id ? 'Edit Product' : 'Add New Product'}
          onClick={() => setProductModalOpen(false)}
          className="fixed inset-0 z-50 bg-[#1C1917]/80 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[94dvh] sm:max-h-[92vh] flex flex-col bg-[#FAF5EC] border-t sm:border border-[#B3965E] shadow-2xl"
          >
            <div className="shrink-0 bg-[#EDE6D8] border-b border-[#C8B89E] px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0F0D0C]">
                {productForm.id ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                aria-label="Close"
                className="w-10 h-10 inline-flex items-center justify-center text-[#0F0D0C] hover:text-[#6E0D0D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-5">
              {productFormError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 bg-[#6E0D0D]/10 border border-[#6E0D0D]/40 text-[#6E0D0D] text-xs font-bold"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{productFormError}</span>
                </div>
              )}

              {/* Big Friendly Image Upload Area */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F0D0C]">
                  Product Photo
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center bg-[#EDE6D8]/50 border border-[#C8B89E] p-4">
                  <div className="w-36 h-36 shrink-0 bg-[#FAF5EC] border border-[#C8B89E] flex items-center justify-center overflow-hidden p-1.5">
                    {productForm.image ? (
                      <ResilientImage
                        src={productForm.image}
                        fallbackSrc={IMAGES.scarvesApparel}
                        alt="Selected product preview"
                        className="w-full h-full object-contain"
                        containerClassName="w-full h-full"
                      />
                    ) : (
                      <div className="text-center text-[#6E0D0D] space-y-1">
                        <ImagePlus className="w-8 h-8 mx-auto opacity-70" />
                        <p className="text-[11px] font-bold">No photo yet</p>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-3 text-center sm:text-left">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleImageFileSelect}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingImage}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#1C1917] text-white hover:bg-[#6E0D0D] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Upload className="w-4 h-4" />
                      <span>
                        {uploadingImage
                          ? 'Uploading Photo...'
                          : productForm.image
                            ? 'Change Photo'
                            : 'Upload Photo from Phone / PC'}
                      </span>
                    </button>
                    <p className="text-xs font-semibold text-[#29231E]">
                      JPG, PNG, WEBP, or GIF (under 5 MB).
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowUrlField((v) => !v)}
                      className="text-xs font-bold text-[#6E0D0D] hover:underline cursor-pointer"
                    >
                      {showUrlField ? 'Hide photo link box' : 'Or paste an image link'}
                    </button>
                  </div>
                </div>

                {showUrlField && (
                  <input
                    type="text"
                    value={productForm.image}
                    onChange={(e) =>
                      setProductForm((prev) => ({ ...prev, image: e.target.value }))
                    }
                    placeholder="/src/assets/images/... or https://..."
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-xs font-semibold bg-[#EDE6D8]/40 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                  />
                )}
              </div>

              {/* Product Name & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="prod-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                  >
                    Product Name
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) =>
                      setProductForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Example: Square Scarf — Style 08"
                    className="w-full px-3.5 py-3 min-h-[46px] text-sm font-semibold bg-[#EDE6D8]/40 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="prod-category"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                  >
                    Category
                  </label>
                  <select
                    id="prod-category"
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="w-full px-3.5 py-3 min-h-[46px] text-sm font-bold bg-[#EDE6D8]/40 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D] cursor-pointer"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Main Fabric & Size / Note */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="prod-fabric"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                  >
                    Main Fabric
                  </label>
                  <select
                    id="prod-fabric"
                    value={productForm.primaryFabric}
                    onChange={(e) => {
                      const next = e.target.value;
                      setProductForm((prev) => ({
                        ...prev,
                        primaryFabric: next,
                        availableFabrics: prev.availableFabrics.includes(next)
                          ? prev.availableFabrics
                          : [next, ...prev.availableFabrics],
                      }));
                    }}
                    className="w-full px-3.5 py-3 min-h-[46px] text-sm font-bold bg-[#EDE6D8]/40 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D] cursor-pointer"
                  >
                    {FABRIC_NAMES.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="prod-size"
                    className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                  >
                    Size (Optional)
                  </label>
                  <input
                    id="prod-size"
                    type="text"
                    value={productForm.dimensionNote}
                    onChange={(e) =>
                      setProductForm((prev) => ({
                        ...prev,
                        dimensionNote: e.target.value,
                      }))
                    }
                    placeholder="Example: 70/70, 100/100"
                    className="w-full px-3.5 py-3 min-h-[46px] text-sm font-semibold bg-[#EDE6D8]/40 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                  />
                </div>
              </div>

              {/* Short Description & Fabric Note */}
              <div className="space-y-1.5">
                <label
                  htmlFor="prod-desc"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                >
                  Short Description
                </label>
                <textarea
                  id="prod-desc"
                  rows={2}
                  value={productForm.description}
                  onChange={(e) =>
                    setProductForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Write a simple sentence about this product..."
                  className="w-full px-3.5 py-2.5 text-sm font-semibold bg-[#EDE6D8]/40 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="prod-note"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F0D0C]"
                >
                  Fabric / Quality Label
                </label>
                <input
                  id="prod-note"
                  type="text"
                  value={productForm.fabricNote}
                  onChange={(e) =>
                    setProductForm((prev) => ({ ...prev, fabricNote: e.target.value }))
                  }
                  placeholder="100% AZO & PCP Free"
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-semibold bg-[#EDE6D8]/40 border border-[#C8B89E] text-[#0F0D0C] focus:outline-none focus:border-[#6E0D0D]"
                />
              </div>

              {/* Optional Available Fabrics Multi-Select */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F0D0C]">
                  Also Available In (Tap to choose)
                </p>
                <div className="flex flex-wrap gap-2">
                  {FABRIC_NAMES.map((fabric) => {
                    const selected = productForm.availableFabrics.includes(fabric);
                    return (
                      <button
                        key={fabric}
                        type="button"
                        onClick={() => toggleAvailableFabric(fabric)}
                        aria-pressed={selected}
                        className={`px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#6E0D0D] text-white border-[#6E0D0D]'
                            : 'bg-[#EDE6D8]/50 text-[#0F0D0C] border-[#C8B89E] hover:border-[#6E0D0D]'
                        }`}
                      >
                        {fabric}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Show on Homepage Toggle */}
              <label className="flex items-center gap-3 p-3.5 bg-[#EDE6D8]/50 border border-[#C8B89E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={productForm.featured}
                  onChange={(e) =>
                    setProductForm((prev) => ({ ...prev, featured: e.target.checked }))
                  }
                  className="w-5 h-5 accent-[#6E0D0D]"
                />
                <span className="text-sm font-bold text-[#0F0D0C]">
                  Show this product on the Homepage carousel
                </span>
              </label>

              </div>

              {/* Sticky Save / Cancel Footer */}
              <div className="shrink-0 bg-[#EDE6D8] border-t border-[#C8B89E] px-4 sm:px-6 py-3.5 grid grid-cols-2 sm:flex sm:justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="min-h-[46px] px-4 sm:px-6 text-xs font-bold uppercase tracking-wider bg-[#FAF5EC] border border-[#C8B89E] text-[#0F0D0C] hover:border-[#0F0D0C] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct || uploadingImage}
                  className="min-h-[46px] px-4 sm:px-8 text-xs font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] disabled:opacity-60 cursor-pointer"
                >
                  {savingProduct
                    ? 'Saving...'
                    : productForm.id
                      ? 'Save Changes'
                      : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE PRODUCT CONFIRMATION MODAL */}
      {productToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setProductToDelete(null)}
          className="fixed inset-0 z-50 bg-[#1C1917]/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FAF5EC] border border-[#6E0D0D] p-6 space-y-5 shadow-2xl"
          >
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#0F0D0C]">
                Delete this product?
              </h2>
              <p className="text-sm font-semibold text-[#29231E]">
                Are you sure you want to remove <strong>{productToDelete.name}</strong> from your website?
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="min-h-[44px] px-4 text-xs font-bold uppercase tracking-wider border border-[#C8B89E] text-[#0F0D0C] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deletingProduct}
                onClick={handleDeleteProduct}
                className="min-h-[44px] px-4 text-xs font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] cursor-pointer disabled:opacity-60"
              >
                {deletingProduct ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CATEGORY CONFIRMATION MODAL */}
      {categoryToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setCategoryToDelete(null)}
          className="fixed inset-0 z-50 bg-[#1C1917]/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FAF5EC] border border-[#6E0D0D] p-6 space-y-5 shadow-2xl"
          >
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#0F0D0C]">
                Delete “{categoryToDelete.name}”?
              </h2>
              {categoryToDelete.count > 0 ? (
                <p className="text-sm font-semibold text-[#6E0D0D]">
                  This category currently has{' '}
                  <strong>
                    {categoryToDelete.count}{' '}
                    {categoryToDelete.count === 1 ? 'product' : 'products'}
                  </strong>
                  . If you delete it, those products will also be removed from the website.
                </p>
              ) : (
                <p className="text-sm font-semibold text-[#29231E]">
                  This category is empty and safe to remove.
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCategoryToDelete(null)}
                className="min-h-[44px] px-4 text-xs font-bold uppercase tracking-wider border border-[#C8B89E] text-[#0F0D0C] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deletingCategory}
                onClick={() => handleConfirmDeleteCategory(categoryToDelete.count > 0)}
                className="min-h-[44px] px-4 text-xs font-bold uppercase tracking-wider bg-[#6E0D0D] text-white hover:bg-[#4F0808] cursor-pointer disabled:opacity-60"
              >
                {deletingCategory
                  ? 'Deleting...'
                  : categoryToDelete.count > 0
                    ? 'Delete Category & Items'
                    : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
