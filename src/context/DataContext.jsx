import { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../supabaseClient';

const DataContext = createContext();

export function DataProvider({ children }) {
  // Global State
  const [members, setMembers] = useState([]);
  const [rewards, setRewards] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch members
      const { data: membersData } = await supabase.from('members').select('*').order('join_date', { ascending: false });
      if (membersData) {
        setMembers(membersData.map(m => ({
          ...m,
          joinDate: new Date(m.join_date).toLocaleDateString()
        })));
      }

      // Fetch rewards
      const { data: rewardsData } = await supabase.from('rewards').select('*').order('created_at', { ascending: false });
      if (rewardsData) {
        setRewards(rewardsData);
      }

      // Fetch transactions
      const { data: transactionsData } = await supabase.from('transactions').select('*').order('transaction_date', { ascending: false });
      if (transactionsData) {
        setTransactions(transactionsData.map(t => ({
          ...t,
          date: new Date(t.transaction_date).toLocaleDateString()
        })));
      }

      // Fetch promotions
      const { data: promotionsData } = await supabase.from('promotions').select('*').order('created_at', { ascending: false });
      if (promotionsData) {
        setPromotions(promotionsData);
      }

      // Fetch settings
      const { data: settingsData } = await supabase.from('settings').select('*').limit(1);
      if (settingsData && settingsData.length > 0) {
        setSettings(settingsData[0]);
        if (settingsData[0].brand_color) {
          document.documentElement.style.setProperty('--primary', settingsData[0].brand_color);
        }
      } else {
        setSettings({
          business_name: 'Auram Studio',
          contact_email: 'admin@auramstudio.com',
          website_url: 'https://auramstudio.com',
          brand_color: '#4f46e5',
          currency: 'LKR (Rs)',
          timezone: 'UTC+05:30 (Sri Lanka Time)'
        });
      }
    } catch (error) {
      console.error("Error fetching data from Supabase:", error);
    }
  };

  // Helper Functions
  const addMember = async (memberData) => {
    // Generate a unique 6-character alphanumeric code
    const uniqueCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    const { data, error } = await supabase.from('members').insert([
      {
        name: memberData.name,
        email: memberData.email,
        phone: memberData.phone,
        member_code: uniqueCode,
        status: 'Active',
        tier: 'Bronze',
        points: 0
      }
    ]).select();

    if (error) {
      console.error("Error adding member:", error);
      return null;
    }

    if (data && data.length > 0) {
      const newMember = {
        ...data[0],
        joinDate: new Date(data[0].join_date).toLocaleDateString()
      };
      setMembers([newMember, ...members]);
      return newMember;
    }
  };

  const updateMember = async (id, updatedData) => {
    const { data, error } = await supabase
      .from('members')
      .update(updatedData)
      .eq('id', id)
      .select();

    if (error) {
      console.error("Error updating member:", error);
      return null;
    }

    if (data && data.length > 0) {
      const updatedMember = {
        ...data[0],
        joinDate: new Date(data[0].join_date).toLocaleDateString()
      };
      setMembers(members.map(m => m.id === id ? updatedMember : m));
      return updatedMember;
    }
  };

  const deleteMember = async (id) => {
    const { error } = await supabase
      .from('members')
      .delete()
      .eq('id', id);

    if (error) {
      console.error("Error deleting member:", error);
      return false;
    }

    setMembers(members.filter(m => m.id !== id));
    return true;
  };

  const addReward = async (rewardData, imageFile) => {
    let imageUrl = rewardData.image;

    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('rewards')
        .upload(filePath, imageFile);

      if (uploadError) {
        console.error("Error uploading image:", uploadError);
        return null;
      }

      const { data: publicUrlData } = supabase.storage
        .from('rewards')
        .getPublicUrl(filePath);

      imageUrl = publicUrlData.publicUrl;
    }

    const { data, error } = await supabase.from('rewards').insert([
      {
        title: rewardData.title,
        description: rewardData.description,
        points: rewardData.points || 0,
        category: rewardData.category,
        image: imageUrl,
        status: 'Available'
      }
    ]).select();

    if (error) {
      console.error("Error adding reward:", error);
      return null;
    }

    if (data && data.length > 0) {
      setRewards([data[0], ...rewards]);
      return data[0];
    }
  };

  const addTransaction = async (transactionData) => {
    // Find the member to update their points
    const memberToUpdate = members.find(m => m.name === transactionData.member);
    
    if (memberToUpdate) {
      const pointsChange = parseInt(transactionData.points, 10);
      const newPoints = (memberToUpdate.points || 0) + pointsChange;
      
      // Calculate new tier
      let newTier = 'Bronze';
      if (newPoints >= 10000) newTier = 'Platinum';
      else if (newPoints >= 5000) newTier = 'Gold';
      else if (newPoints >= 1000) newTier = 'Silver';
      
      // Update member in database
      const { error: updateError } = await supabase
        .from('members')
        .update({ points: newPoints, tier: newTier })
        .eq('id', memberToUpdate.id);
        
      if (!updateError) {
        // Update member in local state
        setMembers(prevMembers => prevMembers.map(m => 
          m.id === memberToUpdate.id ? { ...m, points: newPoints, tier: newTier } : m
        ));
      }
    }

    const { data, error } = await supabase.from('transactions').insert([
      {
        member: transactionData.member,
        type: transactionData.type,
        points: transactionData.points
      }
    ]).select();

    if (error) {
      console.error("Error adding transaction:", error);
      return null;
    }

    if (data && data.length > 0) {
      const newTx = {
        ...data[0],
        date: new Date(data[0].transaction_date).toLocaleDateString()
      };
      setTransactions([newTx, ...transactions]);
      return newTx;
    }
  };

  const addPromotion = async (promoData) => {
    const { data, error } = await supabase.from('promotions').insert([
      {
        title: promoData.title,
        description: promoData.description,
        type: promoData.type,
        start_date: promoData.start_date,
        end_date: promoData.end_date,
        status: promoData.status || 'Active'
      }
    ]).select();

    if (error) {
      console.error("Error adding promotion:", error);
      return null;
    }

    if (data && data.length > 0) {
      setPromotions([data[0], ...promotions]);
      return data[0];
    }
  };

  const deletePromotion = async (id) => {
    const { error } = await supabase.from('promotions').delete().eq('id', id);
    if (!error) {
      setPromotions(promotions.filter(p => p.id !== id));
      return true;
    }
    return false;
  };

  const togglePromotionStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Paused' : 'Active';
    const { data, error } = await supabase.from('promotions').update({ status: newStatus }).eq('id', id).select();
    
    if (!error && data && data.length > 0) {
      setPromotions(promotions.map(p => p.id === id ? data[0] : p));
      return data[0];
    }
    return null;
  };

  const updateSettings = async (newSettings) => {
    const { data: existing } = await supabase.from('settings').select('id').limit(1);
    
    let result;
    if (existing && existing.length > 0) {
      const { data, error } = await supabase.from('settings').update(newSettings).eq('id', existing[0].id).select();
      if (!error && data) result = data[0];
      else console.error("Update error", error);
    } else {
      const { data, error } = await supabase.from('settings').insert([newSettings]).select();
      if (!error && data) result = data[0];
      else console.error("Insert error", error);
    }

    if (result) {
      setSettings(result);
      if (result.brand_color) {
        document.documentElement.style.setProperty('--primary', result.brand_color);
      }
      return result;
    }
    return null;
  };

  return (
    <DataContext.Provider value={{
      members,
      addMember,
      updateMember,
      deleteMember,
      rewards,
      addReward,
      transactions,
      addTransaction,
      promotions,
      addPromotion,
      deletePromotion,
      togglePromotionStatus,
      settings,
      updateSettings
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
