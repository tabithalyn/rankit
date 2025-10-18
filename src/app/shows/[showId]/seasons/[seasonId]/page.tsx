import EpisodeCard from "@/components/EpisodeCard";

const SeasonPage = async ({ params }:{
  params: Promise<{
    showId: string;
    seasonId: string;
  }>;
}) => {
  const { showId, seasonId } = await params;

  return (
    <>
      <h1>Show ID: {showId}</h1>
      <p>Season ID: {seasonId}</p>
      <div>
        {episodesData.map((episode) => (
          <EpisodeCard
            key={episode.id}
            show={showId}
            season={seasonId}
          />
        ))}
      </div>
    </>
  );
}
 
export default SeasonPage;