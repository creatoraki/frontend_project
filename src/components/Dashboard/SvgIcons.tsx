export const ProductIcon1 = () => (
  <svg width="100%" height="100%" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#4fc3f7', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#0288d1', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <rect width="300" height="200" fill="#f0f9ff"/>
    <circle cx="150" cy="100" r="60" fill="url(#grad1)" opacity="0.8"/>
    <rect x="120" y="70" width="60" height="60" fill="white" opacity="0.9" rx="8"/>
    <path d="M 140 90 L 150 100 L 160 90" stroke="#4fc3f7" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="145" cy="85" r="3" fill="#4fc3f7"/>
    <circle cx="155" cy="85" r="3" fill="#4fc3f7"/>
    <text x="150" y="170" textAnchor="middle" fill="#0288d1" fontSize="16" fontWeight="600">产品 A</text>
  </svg>
)

export const ProductIcon2 = () => (
  <svg width="100%" height="100%" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#66bb6a', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#388e3c', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <rect width="300" height="200" fill="#f1f8f4"/>
    <polygon points="150,40 200,100 150,160 100,100" fill="url(#grad2)" opacity="0.8"/>
    <rect x="130" y="80" width="40" height="40" fill="white" opacity="0.9" rx="6"/>
    <path d="M 140 100 L 145 105 L 160 90" stroke="#66bb6a" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <text x="150" y="180" textAnchor="middle" fill="#388e3c" fontSize="16" fontWeight="600">产品 B</text>
  </svg>
)

export const ProductIcon3 = () => (
  <svg width="100%" height="100%" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#ffa726', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#f57c00', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <rect width="300" height="200" fill="#fff8f0"/>
    <rect x="90" y="50" width="120" height="100" fill="url(#grad3)" opacity="0.8" rx="12"/>
    <circle cx="150" cy="100" r="35" fill="white" opacity="0.9"/>
    <path d="M 150 80 L 150 100 L 165 100" stroke="#ffa726" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="150" cy="100" r="5" fill="#ffa726"/>
    <text x="150" y="175" textAnchor="middle" fill="#f57c00" fontSize="16" fontWeight="600">产品 C</text>
  </svg>
)

export const ProductIcon4 = () => (
  <svg width="100%" height="100%" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#ef5350', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#c62828', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <rect width="300" height="200" fill="#fff5f5"/>
    <path d="M 150 50 L 200 100 L 150 150 L 100 100 Z" fill="url(#grad4)" opacity="0.8"/>
    <rect x="125" y="75" width="50" height="50" fill="white" opacity="0.9" rx="8"/>
    <path d="M 140 95 L 150 105 M 150 95 L 140 105" stroke="#ef5350" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="160" cy="100" r="8" fill="none" stroke="#ef5350" strokeWidth="3"/>
    <text x="150" y="180" textAnchor="middle" fill="#c62828" fontSize="16" fontWeight="600">产品 D</text>
  </svg>
)

export const ChartIcon = () => (
  <svg width="100%" height="100%" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="chartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#7c4dff', stopOpacity: 0.8 }} />
        <stop offset="100%" style={{ stopColor: '#7c4dff', stopOpacity: 0.2 }} />
      </linearGradient>
    </defs>
    <rect width="300" height="200" fill="#faf5ff"/>
    <path d="M 30 170 L 60 140 L 90 150 L 120 110 L 150 120 L 180 80 L 210 90 L 240 60 L 270 70"
          stroke="#7c4dff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M 30 170 L 60 140 L 90 150 L 120 110 L 150 120 L 180 80 L 210 90 L 240 60 L 270 70 L 270 170 Z"
          fill="url(#chartGrad)"/>
    <circle cx="60" cy="140" r="4" fill="#7c4dff"/>
    <circle cx="120" cy="110" r="4" fill="#7c4dff"/>
    <circle cx="180" cy="80" r="4" fill="#7c4dff"/>
    <circle cx="240" cy="60" r="4" fill="#7c4dff"/>
    <text x="150" y="190" textAnchor="middle" fill="#7c4dff" fontSize="14" fontWeight="500">数据趋势图</text>
  </svg>
)

export const DashboardIcon = () => (
  <svg width="100%" height="100%" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="dashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#26c6da', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#00838f', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <rect width="300" height="200" fill="#e0f7fa"/>
    <rect x="40" y="40" width="80" height="60" fill="url(#dashGrad)" opacity="0.7" rx="8"/>
    <rect x="140" y="40" width="120" height="60" fill="url(#dashGrad)" opacity="0.5" rx="8"/>
    <rect x="40" y="120" width="120" height="60" fill="url(#dashGrad)" opacity="0.6" rx="8"/>
    <rect x="180" y="120" width="80" height="60" fill="url(#dashGrad)" opacity="0.8" rx="8"/>
    <text x="150" y="25" textAnchor="middle" fill="#00838f" fontSize="16" fontWeight="600">仪表板</text>
  </svg>
)
