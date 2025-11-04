import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../api';
import TopSearches from '../components/TopSearches.jsx';
import SearchBar from '../components/SearchBar.jsx';
import ImageGrid from '../components/ImageGrid.jsx';
import SearchHistory from '../components/SearchHistory.jsx';
import '../index.css';



function DashboardPage() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [topSearches, setTopSearches] = useState([]);
  const [history, setHistory] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchMessage, setSearchMessage] = useState('Welcome!');
  const [selectedImages, setSelectedImages] = useState([]);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const res = await api.getUser();
        setUser(res.data.user);

        fetchTopSearches();
        fetchHistory();
      } catch (err) {
        console.error('Not authenticated');
        navigate('/');
      }
    };
    checkUser();
  }, [navigate]);

  const fetchTopSearches = async () => {
    try {
      const res = await api.getTopSearches();
      setTopSearches(res.data.topSearches);
    } catch (err) {
      console.error('Error fetching top searches:', err);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await api.getHistory();
      setHistory(res.data.history);
    } catch (err) {
      console.error('Error fetching history:', err);
    }
  };

  const handleDeleteHistory = async (id) => {
    if (!id) return;
    if (!window.confirm('Delete this history item?')) return;
    try {
      // Optimistic UI: remove immediately
      setHistory((prev) => prev.filter((h) => h._id !== id));
      const res = await api.deleteHistory(id);
      // ensure sync
      await fetchHistory();
      if (res && res.data && res.data.success) {
        setSearchMessage('History item deleted');
      } else {
        alert('Delete request completed but server returned unexpected response');
      }
    } catch (err) {
      console.error('Failed to delete history item:', err);
      // revert by refetching
      fetchHistory();
      alert('Failed to delete history item. Check console for details.');
    }
  };

  const handleSearch = async (term) => {
    try {
      // if empty term, treat as clear
      if (!term) {
        setSearchResults([]);
        setSearchMessage('Welcome!');
        setSelectedImages([]);
        return;
      }

      setSearchMessage(`Searching for "${term}"...`);
      const res = await api.postSearch(term);

      setSearchResults(res.data.results);
      setSearchMessage(res.data.message);
      setSelectedImages([]);
      fetchHistory();
      fetchTopSearches();
    } catch (err) {
      console.error('Error during search:', err);
      setSearchMessage('Search failed. Please try again.');
    }
  };

  const handleSelect = (imageId) => {
    setSelectedImages((prevSelected) => {
      if (prevSelected.includes(imageId)) {
        return prevSelected.filter((id) => id !== imageId);
      } else {
        return [...prevSelected, imageId];
      }
    });
  };

  const handleLogout = async () => {
    try {
      await api.logoutUser();
      navigate('/');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="header">
        <h1>Image Dashboard</h1>
        <div className="user-info">
          <span>Welcome, <strong>{user.displayName}</strong>!</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <div className="layout">
        <main className="main-content">
          <SearchBar onSearch={handleSearch} />
          <div className="search-message">
            <p>{searchMessage}</p>
            {selectedImages.length > 0 && (
              <p>Selected: {selectedImages.length} images</p>
            )}
          </div>
          <ImageGrid
            images={searchResults}
            selectedImages={selectedImages}
            onSelect={handleSelect}
          />
        </main>

        <aside className="sidebar">
          <TopSearches topSearches={topSearches} onSearch={handleSearch} />
          <SearchHistory history={history} onSearch={handleSearch} onDelete={handleDeleteHistory} />
        </aside>
      </div>
    </div>
  );
}

export default DashboardPage;