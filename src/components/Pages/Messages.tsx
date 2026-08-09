import AHeaderMassage from "../Massage/AheaderMassage";
import CardMassage from "../Massage/CardMassage";
import FilterAndSearch from "../Massage/Filterandsearch";
import MessageDetail from "../Massage/Massagereply";
import { TableDemo } from "../Massage/Table";

function Messages() {

    return (
        <div >
            <AHeaderMassage />
            <div className="flex gap-6 px-3 mt-2 ">
                <CardMassage />
            </div>
            <FilterAndSearch />

            <div className="flex gap-4 mt-2">
                <TableDemo/>
            <MessageDetail/>

            </div>
        </div>
    )

}

export default Messages;