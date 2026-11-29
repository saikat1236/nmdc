import React from 'react';

export function TickerBar() {
  return (
    <div id="ticker-bar" className="ticker-bar">
      <div className="container ticker-bar__inner">
        <div className="ticker-bar__stock">
          <i className="fa-solid fa-chart-line ticker-bar__icon" aria-hidden="true"></i>
          <span className="ticker-bar__exchange">ADX:</span>
          <span className="ticker-bar__symbol">NMDC</span>
          <span className="ticker-bar__separator">|</span>
          <span className="ticker-bar__price">AED 18.50</span>
          <span className="ticker-bar__change ticker-bar__change--positive">
            <i className="fa-solid fa-caret-up" aria-hidden="true"></i> +0.42 (+2.32%)
          </span>
          <span className="ticker-bar__separator">|</span>
          <span className="ticker-bar__vol">Vol: 3,245,120</span>
        </div>
        <div className="ticker-bar__market">
          <span className="ticker-bar__status-dot"></span>
          <span className="ticker-bar__status-text">Market Open</span>
        </div>
      </div>
    </div>
  );
}

