import { ArrowUp, MoreVertical } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icons in React Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

// Custom Red Dot Icon for the map
const redDotIcon = new L.DivIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: #ef4444; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px rgba(239, 68, 68, 0.5);"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
    popupAnchor: [0, -6]
});

export function DashboardHome() {
  const donutData = [
    { name: 'Pencurian TBS', value: 62.5, color: '#dc2626' }, // Red
    { name: 'Okupasi', value: 25, color: '#1a382e' }, // Dark Green
    { name: 'Kebakaran', value: 12.5, color: '#84cc16' }, // Lime Green
  ];

  // Added coordinates for the map
  const violations = [
    { location: 'PTPN IV KSO Kebun Tanjung Garbus', type: 'Pencurian TBS', level: 'High', lat: 3.5222, lng: 98.8356 }, // Near Medan
    { location: 'PTPN IV Reg 1 Kebun Bangun', type: 'Okupasi', level: 'Medium', lat: 3.0123, lng: 99.1234 }, // North Sumatra
    { location: 'PTPN I Reg 5 Kebun Kalibakar Pancursari', type: 'Okupasi', level: 'High', lat: -8.1234, lng: 112.5678 }, // East Java (Malang area)
    { location: 'PT SGN Jawa Timur II PG Gending', type: 'Perusakan Fasilitas', level: 'Medium', lat: -7.8000, lng: 113.3000 }, // Probolinggo
    { location: 'PT RPN', type: 'Kebakaran', level: 'Low', lat: -6.2000, lng: 106.8166 }, // Jakarta HQ (example)
  ];

  // Specific incident for the "Log Real Time" display
  const activeIncident = { lat: 0.5074, lng: 101.4478, label: 'Areal Kebun Sei Meranti' }; // Riau area

  return (
    <div className="space-y-6 pb-10">   
      {/* Top Section: Indeks Keamanan & Map Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Widget 1: Indeks Keamanan (Gauge) */}
        <div className="lg:col-span-2 bg-[#1a382e] rounded-3xl p-6 text-white relative overflow-hidden shadow-lg border border-white/5 bg-gradient-to-br from-[#1a382e] to-[#142d24]">
           {/* Header */}
           <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold tracking-tight">Indeks Keamanan</h3>
              <div className="flex flex-col items-end">
                   <span className="text-[10px] text-emerald-200/70">Sort by</span>
                   <button className="text-sm font-bold text-white flex items-center gap-1">
                     Bulan ini <span className="text-[10px] transform rotate-180">▲</span>
                   </button>
              </div>
           </div>

           <div className="flex flex-row items-center gap-4 h-40">
              {/* Gauge */}
              <div className="relative w-40 h-40 flex-shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {/* Background Circle - Thin white/grey */}
                    <circle cx="50" cy="50" r="42" stroke="white" strokeWidth="4" fill="none" className="opacity-20" />
                    {/* Value Circle - Thick Red */}
                    <circle cx="50" cy="50" r="42" stroke="#ef4444" strokeWidth="12" fill="none" strokeDasharray="263.89" strokeDashoffset="79.16" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <span className="text-4xl font-bold mt-1">70%</span>
                     <span className="text-[10px] uppercase tracking-widest text-emerald-200/80 font-semibold mt-1">TINGGI</span>
                  </div>
              </div>
              
              {/* Mini Map Thumbnail - Focus on whole map or specific island as per design */}
              <div className="flex-1 h-full rounded-xl relative overflow-hidden">
                 {/* Leaflet Mini Map */}
                 <MapContainer 
                    center={[-0.7893, 113.9213]} // Indonesia Center
                    zoom={4} 
                    zoomControl={false} 
                    dragging={false}
                    attributionControl={false}
                    className="w-full h-full bg-transparent"
                    style={{ background: 'transparent' }}
                 >
                    <TileLayer
                        url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png" 
                    />
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, #1a382e 0%, transparent 50%)', zIndex: 400, pointerEvents: 'none' }}></div>
                    <Marker position={[activeIncident.lat, activeIncident.lng]} icon={redDotIcon} />
                 </MapContainer>
                  {/* Overlay text "Read More" in bottom right of map area? Image shows it. */}
                 <div className="absolute bottom-1 right-2 z-50 text-[10px] text-emerald-200/50 cursor-pointer hover:text-white">Read More</div>
              </div>
           </div>

           <div className="mt-2 flex items-center text-sm ml-2">
              <div className="flex items-center text-red-500 font-bold bg-white/10 px-2 py-0.5 rounded-full mr-2">
                 <ArrowUp className="h-3 w-3 mr-1" />
                 <span>3.54 %</span>
              </div>
              <span className="text-emerald-100/60 text-xs">dari bulan lalu</span>
           </div>
        </div>

        {/* Widget 2: Status Real-Time (Map) */}
        <div className="lg:col-span-3 bg-[#1a382e] rounded-3xl p-6 text-white relative overflow-hidden shadow-lg border border-white/5 bg-gradient-to-br from-[#1a382e] to-[#142d24] flex flex-col">
           <div className="flex justify-between items-start z-10 mb-2">
              <div>
                  {/* Swapped order to match image: "Overview See Details" is top right */}
              </div>
              <div className="absolute top-6 right-6 flex items-baseline gap-2 text-sm">
                 <span className="font-bold text-xl">Overview</span> 
                 <span className="text-emerald-200/60 text-xs cursor-pointer hover:text-white underline decoration-dotted">See Details</span>
              </div>
           </div>
           
           {/* Title Section */}
           <div className="mb-6 mt-1">
                <h2 className="text-3xl font-normal leading-tight">Status Real-Time<br/><span className="font-light opacity-90">Penanganan Insiden</span></h2>
           </div>

           <div className="flex flex-col md:flex-row gap-4 relative z-10 flex-1">
                <div className="space-y-8 min-w-[200px] z-20 pointer-events-none mt-2">
                    <div>
                        <p className="text-xs text-emerald-200/60 mb-1 font-medium">Rata-rata waktu respon</p>
                        <p className="text-5xl font-medium font-sans">10 j 35 m</p>
                    </div>
                    <div>
                        <p className="text-xs text-emerald-200/60 mb-1 font-medium">Laporan diselesaikan</p>
                        <p className="text-5xl font-medium font-sans">87 %</p>
                    </div>
                    
                    <div className="pt-2 pointer-events-auto">
                        <p className="text-[10px] text-emerald-200/50 uppercase tracking-widest font-bold mb-2">Log Real Time</p>
                        <div className="border-l-2 border-red-500 pl-3">
                            <p className="text-xs text-red-400 font-bold uppercase tracking-wide">[MERAH] DARURAT KEBAKARAN</p>
                            <p className="text-[10px] text-emerald-100/70 mt-1 leading-relaxed max-w-[240px]">
                                Areal Kebun Sei Meranti Afdeling 3 Blok 27 Pukul 16.47 WIB <br/>
                                <span className="opacity-50">Asisten Afdeling 3</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Main Interactive Map - Should be larger and dominant */}
                <div className="flex-1 min-h-[300px] relative -mr-6 -mb-6 mt-4 md:mt-0"> {/* Negative margins to let map bleed to edges if needed */}
                    <div className="w-full h-full rounded-tl-3xl overflow-hidden relative border-t border-l border-white/10 shadow-2xl">
                         <MapContainer 
                            center={[-2.0, 118.0]} 
                            zoom={4.5} 
                            scrollWheelZoom={false}
                            zoomControl={false}
                            className="w-full h-full bg-[#1a382e]"
                            style={{ background: '#1a382e' }} // Match card bg
                            ref={(map: any) => { if (map) (window as any).dashboardMap = map; }}
                        >
                            {/* Using a light/white map style to match the image's white map on green bg */}
                            <TileLayer
                                url="https://cartodb-basemaps-{s}.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png"
                                className="opacity-90 grayscale contrast-125 invert" 
                            />
                            
                            {/* Plot Violations */}
                            {violations.map((v, i) => (
                                <Marker key={i} position={[v.lat, v.lng]} icon={redDotIcon}>
                                    <Popup className="custom-popup">
                                        <div className="text-gray-900 text-xs">
                                            <div className="font-bold">{v.type}</div>
                                            <div>{v.level}</div>
                                        </div>
                                    </Popup>
                                </Marker>
                            ))}
                        </MapContainer>
                    </div>
                </div>
           </div>
        </div>
      </div>

      {/* Bottom Section: Gangguan & Aset */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* Widget 3: Top 5 Gangguan (Table) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col">
           <h3 className="text-center font-bold text-gray-900 uppercase tracking-wide text-lg mb-6">TOP 5 GANGGUAN</h3>
           
           <div className="overflow-x-auto flex-1">
             <table className="w-full text-sm">
                <thead>
                   <tr className="border-b-2 border-gray-100 text-left">
                     <th className="pb-4 px-2 font-bold text-gray-900 text-xs">Lokasi</th>
                     <th className="pb-4 px-2 font-bold text-gray-900 text-xs text-center">Jenis Gangguan</th>
                     <th className="pb-4 px-2 font-bold text-gray-900 text-xs text-right">Level</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-50/50">
                    {violations.map((item, idx) => (
                        <tr key={idx} className="group hover:bg-gray-50/50">
                           <td className="py-4 px-2 text-[11px] font-semibold text-gray-700 leading-tight w-[45%]">
                                {item.location}
                           </td>
                           <td className="py-4 px-2 text-[11px] text-gray-600 text-center font-medium">{item.type}</td>
                           <td className="py-4 px-2 text-right">
                              <span className={
                                  `text-[10px] font-bold px-3 py-1 rounded-full ${
                                      item.level === 'High' ? 'bg-white text-gray-900' : // Image shows simple text for level? Or status pill? Let's assume pill but minimal. 
                                      // Actually looking at image: "High" is just text? No, it looks like text.
                                      // Wait, let me check the image again...
                                      // It says "High", "Medium", "High" in simple text, black/grey?
                                      // Ah, no, looking at the crop 3... it looks like just text "High", "Medium". 
                                      // Let's stick to simple text if I can't confirm pill. 
                                      // But previous code had pill. I'll make it clean text or subtle pill.
                                      // Let's go with simple text as per the clean aesthetic.
                                      item.level === 'High' ? 'text-gray-900' : 
                                      item.level === 'Medium' ? 'text-gray-900' : 
                                      'text-gray-900'
                                  }`
                              }>
                                  {item.level}
                              </span>
                           </td>
                        </tr>
                    ))}
                </tbody>
             </table>
           </div>
        </div>

        {/* Widget 4 & 5: Kerugian Aset & Analitik */}
        <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full">
                 {/* Left: Chart */}
                 <div className="relative">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="font-bold text-xl text-gray-900">Kerugian Aset per Kategori</h3>
                        <MoreVertical className="h-5 w-5 text-gray-400 cursor-pointer" />
                    </div>
                    
                    <div className="flex flex-row items-center">
                        <div className="h-48 w-48 relative flex-shrink-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={donutData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        paddingAngle={0}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {donutData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                             {/* Inner percentage or label if needed */}
                        </div>

                        {/* Legend on the right (or bottom on mobile) */}
                        <div className="flex flex-col gap-2 ml-4 text-[10px] flex-1">
                             <div className="flex items-center justify-between">
                                 <div className="flex items-center gap-2">
                                     <div className="w-2 h-2 rounded-full bg-red-600" />
                                     <span className="font-bold text-gray-700">Pencurian TBS</span>
                                 </div>
                                 <span className="text-gray-500 font-mono">62.5%</span>
                             </div>
                             <div className="flex items-center justify-between">
                                 <div className="flex items-center gap-2">
                                     <div className="w-2 h-2 rounded-full bg-[#1a382e]" /> {/* Dark Green */}
                                     <span className="font-bold text-gray-700">Okupasi</span>
                                 </div>
                                 <span className="text-gray-500 font-mono">25%</span>
                             </div>
                             <div className="flex items-center justify-between">
                                 <div className="flex items-center gap-2">
                                     <div className="w-2 h-2 rounded-full bg-[#a3e635]" /> {/* Light Green / Lime */}
                                     <span className="font-bold text-gray-700">Kebakaran</span>
                                 </div>
                                 <span className="text-gray-500 font-mono">12.5%</span>
                             </div>
                              {/* Values column */}
                             <div className="mt-2 pt-2 border-t border-gray-100 flex flex-col gap-1 text-gray-400">
                                 <div className="flex justify-between"><span>Pencurian TBS</span> <span>Rp1.000.000.000</span></div>
                                 <div className="flex justify-between"><span>Okupasi</span> <span>Rp900.000</span></div>
                                 <div className="flex justify-between"><span>Kebakaran</span> <span>Rp40.000</span></div>
                                 <div className="flex justify-between"><span>Lain-lain</span> <span>Rp3.657</span></div>
                             </div>
                        </div>
                    </div>
                 </div>

                 {/* Right: Total & Analytics Box */}
                 <div className="space-y-6 flex flex-col justify-between h-full">
                     {/* Total Box */}
                     <div className="bg-white border text-center rounded-xl p-4 shadow-sm border-gray-100">
                         <h4 className="text-sm font-bold text-red-500 uppercase tracking-widest mb-1">TOTAL KERUGIAN ASET</h4>
                         <p className="text-3xl font-bold text-red-600 font-serif">
                             <span className="text-lg align-top mr-1 font-sans text-gray-400">Rp</span>
                             1.000.943.657<span className="text-lg text-gray-400">, 50</span>
                         </p>
                     </div>

                     {/* Analytics Banner */}
                     <div className="bg-[#1a382e] rounded-xl p-6 text-white relative overflow-hidden flex-1 flex flex-col justify-center">
                         <h4 className="text-lg font-normal mb-2">Analitik Tren & Prediksi</h4>
                         <p className="text-sm text-emerald-100/90 leading-relaxed font-light">
                            Prediksi peningkatan okupasi di wilayah
                            <br/>
                            Kalimantan Timur bulan depan.
                         </p>
                         {/* Decoration */}
                         <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-bl-full pointer-events-none" />
                     </div>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
}
