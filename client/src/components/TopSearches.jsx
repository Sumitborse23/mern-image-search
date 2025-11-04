import React from 'react';

// Styles moved to index.css

function TopSearches({ topSearches, onSearch }) {
  return (
    <div className="widget">
      <h3 className="widget-title">Top Searches</h3>
      {topSearches.length > 0 ? (
        <div className="tag-cloud">
          {topSearches.map((item) => (
            <button
              key={item.term}
              className="tag"
              onClick={() => onSearch(item.term)}
            >
              {item.term} ({item.count})
            </button>
          ))}
        </div>
      ) : (
        <p className="empty-message">No top searches yet.</p>
      )}
    </div>
  );
}

export default TopSearches;