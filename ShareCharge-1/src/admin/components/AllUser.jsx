import React, { useState, useEffect } from 'react';
import { getAllUsers, deleteUser } from '../../auth/user';
import {balanceUsingUserId} from "../../auth/wallet"

const AllUser = () => {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expandedUsers, setExpandedUsers] = useState(new Set());
    const [deletingUsers, setDeletingUsers] = useState(new Set());
    const [balance, setBalance] = useState();

    useEffect(() => {
        fetchUsers();
        fetchBalance();
    }, []);
    
    const fetchBalance = async () => {
        const response = await balanceUsingUserId();
        setBalance(response.balance);
        console.log(response.balance, "balance of user");
    }
    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await getAllUsers();
            if (response.success) {
                setUsers(response.users);
                console.log(response.users,"all user information ")
            } else {
                setError('Failed to fetch users');
            }
        } catch (err) {
            setError('Error: ' + (err.message || 'Failed to fetch users'));
            console.error('Error fetching users:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
            return;
        }

        try {
            setDeletingUsers(prev => new Set([...prev, userId]));
            console.log('Starting delete operation for user:', userId);
            
            const response = await deleteUser(userId);
            console.log('Delete response received:', response);

            if (response.success) {
                setUsers(prevUsers => prevUsers.filter(user => user._id !== userId));
                alert('User deleted successfully');
            } else {
                console.error('Delete operation failed:', response);
                alert(response.message || 'Failed to delete user. Please try again.');
            }
        } catch (err) {
            console.error('Error in delete operation:', err);
            alert('Error deleting user: ' + (err.response?.data?.message || err.message || 'Unknown error occurred'));
        } finally {
            setDeletingUsers(prev => {
                const newSet = new Set(prev);
                newSet.delete(userId);
                return newSet;
            });
        }
    };

    const toggleUserExpand = (userId) => {
        setExpandedUsers(prev => {
            const newSet = new Set(prev);
            if (newSet.has(userId)) {
                newSet.delete(userId);
            } else {
                newSet.add(userId);
            }
            return newSet;
        });
    };

    // Filter users based on search term
    const filteredUsers = users.filter(user => {
        const searchValue = searchTerm.toLowerCase();
        return (
            user.firstName?.toLowerCase().includes(searchValue) ||
            user.lastName?.toLowerCase().includes(searchValue) ||
            user.email?.toLowerCase().includes(searchValue) ||
            user.mobile?.includes(searchValue) ||
            user.pincode?.includes(searchValue)
        );
    });

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen text-black">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6 text-black">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="p-6 text-black">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6">
                <h1 className="text-2xl font-bold mb-4 md:mb-0">All Users</h1>
                <div className="w-full md:w-1/3">
                    <input
                        type="text"
                        placeholder="Search by name, email, mobile..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                </div>
            </div>

            {filteredUsers.length === 0 ? (
                <div className="text-center py-8">
                    <p className="text-gray-500">No users found matching your search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredUsers.map(user => (
                        <div key={user._id} className="bg-white rounded-lg shadow-md p-6 transition-all duration-300">
                            {/* Basic User Info - Always Visible */}
                            <div className="flex items-center space-x-4 mb-4">
                                {user.profileImage ? (
                                    <img 
                                        src={user.profileImage} 
                                        alt="Profile" 
                                        className="w-16 h-16 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                                        <span className="text-2xl text-gray-600">
                                            {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
                                        </span>
                                    </div>
                                )}
                                <div>
                                    <h2 className="text-xl font-semibold">
                                        {user.firstName} {user.lastName}
                                    </h2>
                                    <p className="text-gray-600">{user.email}</p>
                                </div>
                            </div>

                            {/* Expandable Content */}
                            {expandedUsers.has(user._id) && (
                                <div className="mt-4 space-y-4 animate-fadeIn">
                                    <div className="space-y-2 text-gray-600">
                                        <p>
                                            <span className="font-medium">Mobile:</span> {user.mobile || 'Not provided'}
                                        </p>
                                        <p>
                                            <span className="font-medium">Pincode:</span> {user.pincode || 'Not provided'}
                                        </p>
                                        <p>
                                            <span className="font-medium">Amount :</span> {user.wallet.balance || 'Not provided'}
                                        </p>
                                    </div>

                                    {/* Vehicles Section */}
                                    <div>
                                        <h3 className="text-lg font-semibold mb-3 border-t pt-4">Vehicles</h3>
                                        {user.vehicles && user.vehicles.length > 0 ? (
                                            <div className="space-y-3">
                                                {user.vehicles.map(vehicle => (
                                                    <div 
                                                        key={vehicle._id} 
                                                        className="bg-gray-50 p-3 rounded-md hover:bg-gray-100 transition-colors"
                                                    >
                                                        <div className="flex justify-between items-start">
                                                            <div>
                                                                <p className="font-medium">
                                                                    {vehicle.brand} {vehicle.model}
                                                                </p>
                                                                <p className="text-sm text-gray-600">
                                                                    {vehicle.numberPlate}
                                                                </p>
                                                                <p className="text-sm text-gray-600">
                                                                    Type: {vehicle.type}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-500 italic">No vehicles registered</p>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="mt-4 flex justify-between items-center">
                                <button
                                    onClick={() => toggleUserExpand(user._id)}
                                    className="text-green-600 hover:text-green-700 font-medium transition-colors duration-200"
                                >
                                    {expandedUsers.has(user._id) ? 'Show Less' : 'Read More'}
                                </button>
                                <button
                                    onClick={() => handleDeleteUser(user._id)}
                                    disabled={deletingUsers.has(user._id)}
                                    className={`px-4 py-2 rounded-lg text-white transition-colors duration-200 ${
                                        deletingUsers.has(user._id)
                                            ? 'bg-gray-400 cursor-not-allowed'
                                            : 'bg-red-500 hover:bg-red-600'
                                    }`}
                                >
                                    {deletingUsers.has(user._id) ? 'Deleting...' : 'Delete User'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AllUser;
