import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../services/supabase';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const CartContext = createContext({});

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setCart(null);
      setCartItems([]);
      return;
    }
    setLoading(true);
    try {
      let { data: existingCart } = await supabase
        .from('carts')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (!existingCart) {
        const { data: newCart } = await supabase
          .from('carts')
          .insert({ user_id: user.id })
          .select()
          .single();
        existingCart = newCart;
      }

      setCart(existingCart);

      const { data: items } = await supabase
        .from('cart_items')
        .select(`
          *,
          products (id, name, price, image_url, is_active),
          product_variants (id, size, stock, sku)
        `)
        .eq('cart_id', existingCart.id);

      setCartItems(items || []);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, variantId, quantity = 1) => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return { error: { message: 'Not authenticated' } };
    }

    try {
      const { data: variant } = await supabase
        .from('product_variants')
        .select('stock')
        .eq('id', variantId)
        .single();

      if (!variant || variant.stock < quantity) {
        toast.error('Not enough stock available');
        return { error: { message: 'Insufficient stock' } };
      }

      const existing = cartItems.find(
        item => item.product_id === productId && item.variant_id === variantId
      );

      if (existing) {
        const newQty = existing.quantity + quantity;
        if (newQty > variant.stock) {
          toast.error('Cannot add more than available stock');
          return { error: { message: 'Exceeds stock' } };
        }
        const { error } = await supabase
          .from('cart_items')
          .update({ quantity: newQty })
          .eq('id', existing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('cart_items')
          .insert({
            cart_id: cart.id,
            product_id: productId,
            variant_id: variantId,
            quantity
          });
        if (error) throw error;
      }

      await fetchCart();
      toast.success('Added to cart!');
      return { error: null };
    } catch (error) {
      toast.error('Failed to add to cart');
      return { error };
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return removeFromCart(itemId);

    try {
      const item = cartItems.find(i => i.id === itemId);
      if (item) {
        const { data: variant } = await supabase
          .from('product_variants')
          .select('stock')
          .eq('id', item.variant_id)
          .single();

        if (variant && quantity > variant.stock) {
          toast.error('Not enough stock available');
          return;
        }
      }

      const { error } = await supabase
        .from('cart_items')
        .update({ quantity })
        .eq('id', itemId);
      if (error) throw error;
      await fetchCart();
    } catch (error) {
      toast.error('Failed to update quantity');
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('id', itemId);
      if (error) throw error;
      await fetchCart();
      toast.success('Removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const clearCart = async () => {
    if (!cart) return;
    try {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('cart_id', cart.id);
      if (error) throw error;
      setCartItems([]);
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  const cartTotal = cartItems.reduce((sum, item) => {
    return sum + (item.products?.price || 0) * item.quantity;
  }, 0);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    cart,
    cartItems,
    cartCount,
    cartTotal,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    fetchCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
