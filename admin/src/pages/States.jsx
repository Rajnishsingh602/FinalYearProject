import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { backendUrl } from '../App';
import { toast } from 'react-toastify';

// ---- NEW: Array of all Indian States and Union Territories ----
const indianStatesAndUTs = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", 
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", 
  "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", 
  "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", 
  "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", 
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", 
  "Ladakh", "Lakshadweep", "Puducherry"
];

const States = ({ token }) => {
  const [newState, setNewState] = useState("");
  const [statesList, setStatesList] = useState([]);
  const [isBulkAdding, setIsBulkAdding] = useState(false);

  const fetchStates = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/state/list`);
      if (response.data.success) {
        setStatesList(response.data.states);
      } else {
        toast.error("Failed to fetch states");
      }
    } catch (error) {
      toast.error("Error fetching states");
    }
  };

  useEffect(() => {
    fetchStates();
  }, []);

  const handleAddState = async (e) => {
    e.preventDefault();
    if (!newState.trim()) {
      toast.error("State name cannot be empty");
      return;
    }
    try {
      const response = await axios.post(`${backendUrl}/api/state/add`, { name: newState }, { headers: { token } });
      if (response.data.success) {
        toast.success("State added successfully!");
        setNewState("");
        fetchStates();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("An error occurred while adding the state.");
    }
  };

  // ---- NEW: Function to add all states in one click ----
  const handleBulkAdd = async () => {
    if (!window.confirm("Are you sure you want to add all Indian states to the database? This is a one-time action.")) {
      return;
    }
    setIsBulkAdding(true);
    toast.info("Adding all states, this may take a moment...");

    const requests = indianStatesAndUTs.map(stateName => 
      axios.post(`${backendUrl}/api/state/add`, { name: stateName }, { headers: { token } })
    );

    const results = await Promise.allSettled(requests);
    
    const successfulAdds = results.filter(res => res.status === 'fulfilled' && res.value.data.success).length;
    
    toast.success(`${successfulAdds} states added successfully! Others may have already existed.`);
    fetchStates(); // Refresh the list
    setIsBulkAdding(false);
  };

  return (
    <div className='flex flex-col w-full p-4'>
      <h2 className='text-2xl font-semibold mb-4'>Manage Ethnic Wear States</h2>
      
      <form onSubmit={handleAddState} className='flex items-center gap-4 mb-6'>
        {/* ... (form for adding a single state remains the same) ... */}
      </form>

      {/* ---- NEW: Section for the bulk add button ---- */}
      <div className='mb-6 p-4 border rounded-md bg-gray-50'>
        <h3 className='text-lg font-medium'>One-Click Setup</h3>
        <p className='text-sm text-gray-600 mb-3'>
          If this is your first time, click this button to add all states and union territories of India to your database automatically.
        </p>
        <button 
          onClick={handleBulkAdd} 
          disabled={isBulkAdding || statesList.length > 0} 
          className='w-auto px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-gray-400 disabled:cursor-not-allowed'
        >
          {isBulkAdding ? 'Adding...' : 'Add All Indian States'}
        </button>
        {statesList.length > 0 && <p className='text-xs text-gray-500 mt-2'>Button is disabled because states already exist.</p>}
      </div>

      <div>
        <h3 className='text-xl font-medium mb-2'>Existing States</h3>
        <div className='flex flex-wrap gap-3'>
          {statesList.length > 0 ? (
            statesList.map((state) => (
              <div key={state._id} className='px-4 py-2 bg-gray-200 rounded-md'>
                {state.name}
              </div>
            ))
          ) : (
            <p>No states have been added yet. Use the button above for a quick setup.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default States;