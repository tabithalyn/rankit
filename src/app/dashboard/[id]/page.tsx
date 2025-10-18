const DashboardPage = async ({ params }:{
  params: Promise<{ id: string; }>;
}) => {
  const { id } = await params;

  return (
    <>
      <h1>The Dashboard Page of user {id}</h1>
    </>
  );
}
 
export default DashboardPage;