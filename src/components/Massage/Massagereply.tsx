import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Paperclip, Smile, Send, MoreVertical, Calendar, Tag } from "lucide-react";

export default function MessageDetail() {
  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white border rounded-xl shadow-sm">
     
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Registration Question</h2>
        </div>
        <Button variant="ghost" size="icon">
          <MoreVertical className="w-5 h-5 text-gray-500" />
        </Button>
      </div>

   
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh8penCszY1Vzfmy_4c-63awEBszkkUewUhiQxhmP0jw&s=10" />
            <AvatarFallback>AA</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-gray-900">Ali Ahmadi</p>
            <p className="text-sm text-gray-500">ali.ahmadi@example.com</p>
          </div>
        </div>
        <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-none">New</Badge>
      </div>

      {/* Meta Data */}
      <div className="flex gap-6 mb-6 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>May 20, 2025 - 10:30 AM</span>
        </div>
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4" />
          <span>Registration</span>
        </div>
      </div>

      <hr className="mb-6" />

      
      <div className="text-gray-700 space-y-4 mb-8 leading-relaxed">
        <p>Hello Admin,</p>
        <p>I can't complete my registration for the React Advanced course. It shows an error after payment. Please help me resolve this issue.</p>
        <p>Thanks!<br />Ali</p>
      </div>

    
      <div className="space-y-4">
        <p className="font-medium text-gray-900">Reply</p>
        <Textarea placeholder="Type your reply..." className="min-h-[120px]" />
        
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <Button variant="outline" size="icon">
              <Paperclip className="w-4 h-4 text-gray-500" />
            </Button>
            <Button variant="outline" size="icon">
              <Smile className="w-4 h-4 text-gray-500" />
            </Button>
          </div>
          <Button className="bg-indigo-600 hover:bg-indigo-700 gap-2">
            <Send className="w-4 h-4" />
            Send Reply
          </Button>
        </div>
      </div>
    </div>
  );
}
