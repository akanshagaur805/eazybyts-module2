import Sidebar from "./components/Sidebar";
import BarRatioChart from "./components/BarRatioChart";

import TotalSalesChart from "./components/TotalSalesChart";
import TopSalesMarket from "./components/TopSalesMarket";
import PortfolioCircle from "./components/PortfolioCircle";




export default function App() {
  return (
    <div className="flex bg-[#0F1123] min-h-screen text-white">
      <Sidebar />
      <div className="ml-[330px] w-full p-10 space-y-10 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PortfolioCircle />
          <TotalSalesChart />
          
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         
         <BarRatioChart />
         </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       
          <TopSalesMarket />
       

        

         
        
        </div>
      </div>
    </div>
  );
}
