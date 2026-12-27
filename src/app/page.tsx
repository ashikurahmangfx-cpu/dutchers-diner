import Site from "@/components/Site";
import { getDishes } from "@/lib/queries";


export default async function Home() {
  const dishes = await getDishes();
  return <Site dishes={dishes} />;
}
