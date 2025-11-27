import { create } from "zustand";

export interface Address {
  id: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault?: boolean;
}

interface AddressState {
  addresses: Address[];
  selectedAddressId: string | null;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setSelectedAddress: (id: string | null) => void;
  setDefaultAddress: (id: string) => void;
  getSelectedAddress: () => Address | null;
  getDefaultAddress: () => Address | null;
}

export const useAddressStore = create<AddressState>((set, get) => ({
  addresses: [],
  selectedAddressId: null,
  
  addAddress: (address) => {
    const newAddress: Address = {
      ...address,
      id: `addr_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };
    
    // If this is the first address or marked as default, set it as default
    if (get().addresses.length === 0 || address.isDefault) {
      newAddress.isDefault = true;
      // Remove default from other addresses
      const updatedAddresses = get().addresses.map(addr => ({
        ...addr,
        isDefault: false,
      }));
      set({
        addresses: [...updatedAddresses, newAddress],
        selectedAddressId: newAddress.id,
      });
    } else {
      newAddress.isDefault = false;
      set({
        addresses: [...get().addresses, newAddress],
      });
    }
  },
  
  updateAddress: (id, updates) => {
    const addresses = get().addresses.map(addr => {
      if (addr.id === id) {
        const updated = { ...addr, ...updates };
        // If setting as default, remove default from others
        if (updates.isDefault) {
          return updated;
        }
        return updated;
      }
      // Remove default from others if this address is being set as default
      if (updates.isDefault) {
        return { ...addr, isDefault: false };
      }
      return addr;
    });
    
    set({ addresses });
  },
  
  deleteAddress: (id) => {
    const addresses = get().addresses.filter(addr => addr.id !== id);
    const deletedWasSelected = get().selectedAddressId === id;
    const deletedWasDefault = get().addresses.find(addr => addr.id === id)?.isDefault;
    
    // If deleted address was selected or default, select another address or null
    let selectedAddressId = get().selectedAddressId;
    if (deletedWasSelected || deletedWasDefault) {
      const firstAddress = addresses[0];
      if (firstAddress) {
        firstAddress.isDefault = true;
        selectedAddressId = firstAddress.id;
      } else {
        selectedAddressId = null;
      }
    }
    
    set({ addresses, selectedAddressId });
  },
  
  setSelectedAddress: (id) => {
    set({ selectedAddressId: id });
  },
  
  setDefaultAddress: (id) => {
    const addresses = get().addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id,
    }));
    set({ addresses, selectedAddressId: id });
  },
  
  getSelectedAddress: () => {
    const selectedId = get().selectedAddressId;
    if (selectedId) {
      return get().addresses.find(addr => addr.id === selectedId) || null;
    }
    return get().getDefaultAddress();
  },
  
  getDefaultAddress: () => {
    return get().addresses.find(addr => addr.isDefault) || get().addresses[0] || null;
  },
}));

