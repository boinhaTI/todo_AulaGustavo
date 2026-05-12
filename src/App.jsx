import Card from "./components/Card";
import Header from "./components/Header";

export default function App() {
  return (
    <>
      <Header />
      <div className="flex flex-col gap-2 mt-4 sm:flex-row">
        <Card />
        <Card />
        <Card />
      </div>
    </>
  )
}