import Header from "../components/Header";
import Liveprice from "../components/Liveprice";
import Chart from "../components/Chart";
import Signal from "../components/Signal";
import Indicators from "../components/Indicators";
import Levels from "../components/Levels";
import Timeframes from "../components/Timeframes";
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <Header />
      <Chart />
      <Liveprice />
      <Signal />
      <Indicators />
      <Levels />
      <Timeframes />
    </main>
  );
}