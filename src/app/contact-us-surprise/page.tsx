import type { Metadata } from "next";
import { surpriseServices } from "@/components/surprise/SurpriseDirectory";
import ContactUsSurprise from "@/components/landing/contact-us-surprise";
const title = "Personalized Surprise Websites | Birthday, Anniversary & Proposal | LoveVerse";
const description = "Compare birthday, anniversary and proposal surprise websites. Explore digital demos, prepare your photos and message, and contact LoveVerse about your occasion.";
export const metadata: Metadata = { title, description, alternates: { canonical: "https://www.myloveverse.com/contact-us-surprise" }, openGraph: { title, description, url: "https://www.myloveverse.com/contact-us-surprise", type: "website", siteName: "LoveVerse", images: [{url:"/og/loveverse-og.jpg",width:1200,height:630,alt:"Personalized LoveVerse surprise websites"}] }, twitter: {card:"summary_large_image",title,description,images:["/og/loveverse-og.jpg"]} };
export default function Page() {
 const schema={"@context":"https://schema.org","@type":"CollectionPage",name:title,url:"https://www.myloveverse.com/contact-us-surprise",description,mainEntity:{"@type":"ItemList",itemListElement:surpriseServices.map((service,index)=>({"@type":"ListItem",position:index+1,name:service.title,url:`https://www.myloveverse.com${service.href}`}))}};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} /><ContactUsSurprise /></>;
}
