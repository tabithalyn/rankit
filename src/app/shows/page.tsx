import TvShowCard from "@/components/TvShowCard";

const ShowsPage = () => {
  return (
    <>
      <div>
        {resultsData.map((results, index) => (
          <TvShowCard key={index} show={results.id} />
        ))}
      </div>
    </>
  );
}
 
export default ShowsPage;