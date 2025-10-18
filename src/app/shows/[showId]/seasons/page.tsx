import SeasonCard from "@/components/SeasonCard";

const SeasonsPage = async ({ params }:{
  params: Promise<{ showId: string; }>;
}) => {
  const { showId } = await params;

  return (
    <>
      <h1>Show ID: {showId}</h1>
      <div>
        {seasonsData.map((season) => (
          <SeasonCard key={season.id} show={showId} />
        ))}
      </div>
    </>
  );
}
 
export default SeasonsPage;