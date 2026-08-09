import {
    Card,
    CardContent,

} from "@/components/ui/card"
import { CheckCircle,  Mail, MessageCircle, } from "lucide-react"

interface CardData {
    id: number
    title: string;
    value: string;
    change: string | null;
    changeLabel: string;
}

const cardData: CardData[] = [
    {
        id: 1,
        title: "Total Messages",
        value: "1,284",
        change: "⬆️12%",
        changeLabel: "from last week",
    },
    {
        id: 2,
        title: "Unread Messages",
        value: "32",
        change: null,
        changeLabel: "Need your attention",
    },
    {
        id: 3,
        title: "Replied Today",
        value: "18",
        change: "⬆️8%",
        changeLabel: "from yesterday",
    },
];

 export const CardMassage = () => {
    return (
        <>
    {cardData.map((card) => (
<Card>
  <CardContent className="flex gap-5 items-center justify-between">
      <div key={card.id} className="flex items-center gap-3">
        {card.id ===1 ? (
          <MessageCircle
            color="#3B82F6"
            size={48}
            className="bg-[#3b83f654] p-4 rounded-xl"
          />
        ) : null}
        {card.id ===2 ? (
          <Mail
            color="#F97316"
            size={48}
            className="bg-[#f9741646] p-4 rounded-xl"
          />
        ) : null}
        {card.id ===3 ? (
          <CheckCircle
            color="#14B8A6"
            size={48}
            className="bg-[#14b8a522] p-4 rounded-xl"
          />
        ) : null}
        <span>
          <p className="text-sm text-gray-500">{card.title}</p>
          <p className="text-xl font-bold">{card.value}</p>
          <p className="text-sm">
            {card.change ? (
              <span className={card.change.startsWith('⬆️') ? 'text-green-600' : ''}>
                {card.change} {card.changeLabel}
              </span>
            ) : (<span className="text-[#F97316]">{card.changeLabel}</span>)}
           
          </p>
        </span>
      </div>
  </CardContent>
</Card>
    ))}
   </> )}

export default CardMassage