import React from 'react';

function SearchHistory({ history, onSearch, onDelete }) {
  return (
    <div className="widget">
      <h3 className="widget-title">Search History</h3>
      {history.length > 0 ? (
        <ul className="widget-list">
          {history.map((item) => (
            <li key={item._id}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button
                  type="button"
                  className="tag"
                  onClick={() => onSearch && onSearch(item.term)}
                  aria-label={`Search ${item.term}`}
                >
                  <span>{item.term}</span>
                </button>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => onDelete && onDelete(item._id)}
                  aria-label={`Delete ${item.term}`}
                  title="Delete"
                >
                  &#128465;
                </button>
              </div>
              <span className="text-secondary">
                {new Date(item.timestamp).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-message">No search history yet.</p>
      )}
    </div>
  );
}

export default SearchHistory;