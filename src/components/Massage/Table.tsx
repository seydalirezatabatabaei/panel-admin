import {
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PaginationDemo } from "./Pagination";
import { Badge } from "../ui/badge";


interface MessageItem {
    id: string;
    avatar: string;
    userName: string;
    subject: string;
    preview: string;
    timestamp: string;
    status: 'New' | 'Replied' | 'Closed' | 'Pending';
}

const messages: MessageItem[] = [
    {
        id: "1",
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh8penCszY1Vzfmy_4c-63awEBszkkUewUhiQxhmP0jw&s=10",
        userName: "Ali Ahmadi",
        subject: "Registration Question",
        preview: "Hello, I can't complete my registration for the React Advanced course...",
        timestamp: "2 min ago",
        status: "New"
    },
    {
        id: "2",
        avatar: "https://m.gettywallpapers.com/wp-content/uploads/2023/07/The-Lord-Of-The-Rings-Pfp-for-profile.jpg",
        userName: "Sara Mohammadi",
        subject: "Assignment Submission",
        preview: "I've uploaded my assignment but it is still showing as \"Not Submitted\".",
        timestamp: "Yesterday",
        status: "Replied"
    },
    {
        id: "3",
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvoJg774W8FTa2UGVmoGGL_JWdASYzO7lzfp9IWYGmHb5e0jYrR8JM3EqE&s=10",
        userName: "Amir Hosseini",
        subject: "Course Access Issue",
        preview: "I cannot access Lesson 4. It says I do not have permission.",
        timestamp: "2 days ago",
        status: "Closed"
    },
    {
        id: "4",
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaOMO1D7AeTm88OEKQBiQkgo43ynyocSgb4L-hn2t6znoFJDKysYWZMjQ&s=10",
        userName: "Neda Ahmadi",
        subject: "Payment Confirmation",
        preview: "I made the payment 3 days ago but it is not updated in my dashboard.",
        timestamp: "3 days ago",
        status: "Pending"
    },
    {
        id: "5",
        avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgjb-12yhyocNdOWMcCPF7LGFFhdGMoi0jFbg8gqfW-f63IQHsB6QatvQ&s=10",
        userName: "Mohammad Rezaei",
        subject: "Certificate Download",
        preview: "How can I download my completion certificate?",
        timestamp: "4 days ago",
        status: "Replied"
    }
];

export function TableDemo() {
    return (
        <div className="w-full  p-6 bg-white border rounded-xl shadow-sm">
            <Table className="h-full">


                <TableBody>
                    {messages.map((massage) => (
                        <TableRow key={massage.id}>
                            <TableCell className="font-medium py-2">

                                <div className="flex gap-3 ">
                                    <Avatar className="h-16 w-16">
                                        <AvatarImage src={massage.avatar} />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                    <div className="w-[100%] flex flex-col gap-4">
                                        <div className=" flex justify-between">
                                            <span className=" flex gap-5">
                                                <p className="text-gray-600">{massage.userName}</p>
                                                <p className="text-blue-700">{massage.subject}</p>
                                            </span>
                                            <span className="text-gray-600">
                                                {massage.timestamp}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-gray-500">
                                            {massage.preview}
                                            <Badge
                                                className={`
                                                    
                                                    ${massage.status === "New"
                                                        ? "bg-purple-100 text-purple-700"
                                                        : ""
                                                    } 
                                                    
                                                    ${massage.status === "Closed"
                                                        ? "bg-gray-300 text-gray-500"
                                                        : ""
                                                    } 
                                                    ${massage.status === "Pending"
                                                        ? "bg-orange-100 text-orange-700"
                                                        : ""
                                                    } 
                                                    ${massage.status === "Replied"
                                                        ? "bg-green-100 text-green-700"
                                                        : ""
                                                    } 
                                                    
                                                    border-none`}
                                            >
                                                {massage.status}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>



                            </TableCell>

                        </TableRow>
                    ))}
                </TableBody>
                <TableFooter>
                    <TableRow className="w-[100%]">
                        <TableCell className="flex justify-between w-[100%] py-3">

                            <span className=" text-gray-600">
                                Showing 1 to 5 of 32 messages
                            </span>
                            <PaginationDemo />


                        </TableCell>

                    </TableRow>
                </TableFooter>
            </Table>
        </div>

    )
}
