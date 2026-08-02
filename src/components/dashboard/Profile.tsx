import { Mail, MapPin, User } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import ProfileStatus from "../ui/status";

interface User {
  name: string;
  avatar?: string;
  role?: string;
  bio?: string;
  location?: string;
  email?: string;
  verified?: boolean;
}

interface UserProfile1Props {
  user?: User;
  className?: string;
}

const UserProfile1 = ({
  user = {
    name: "Ali Ahmadi",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar/avatar8.jpg",
    role: "Frontend Developer Student",
    bio: "Crafting intuitive digital experiences with a focus on accessibility and user delight. Previously at Figma and Stripe.",
    location: " Tehran ,Iran",
    // email: "alex.morgan@email.com",
    verified: true,
  },
  className,
}: UserProfile1Props) => {
  return (
    <section className={cn("w-full", className)}>
      <div className="w-full">
        <Card className="w-full h-[250px] rounded-2xl border border-gray-100 shadow-sm">
          <CardHeader className="pb-0">
            <div className="flex flex-row items-center gap-4">
              <Avatar className="size-16">
                <AvatarImage
                  src={user.avatar}
                  alt={user.name}
                  className="object-cover"
                />
                {/* <AvatarFallback className="text-2xl font-semibold">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback> */}
              </Avatar>
              <div className="space-y-1 flex flex-col">
                <div className="flex items-center justify-center gap-5">
                  <h3 className="text-md font-semibold  mr-4 ">{user.name}</h3>
                  {user.verified && (
                    <Badge
                      variant="secondary"
                      className="text-[10px] bg-purple-200 text-purple-700  w-14 h-4"
                    >
                      Premium
                    </Badge>
                  )}
                </div>
                {user.role && (
                  <p className="text-xs text-slate-500">{user.role}</p>
                )}
                <CardContent className="">
                  <div className="flex flex-col items-start gap-2 text-sm text-slate-500">
                    {user.location && (
                      <div className="flex items-center gap-1.5 ">
                        <MapPin className="size-2.5" />

                        <span>{user.location}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </div>
            </div>
          </CardHeader>
          <CardDescription className="grid grid-cols-3 divide-x divide-slate-300 mt-6">
            <ProfileStatus value={12} label="Courses" />
            <ProfileStatus value={8} label="Certificates" />
            <ProfileStatus value={245} label="Points" />
          </CardDescription>
          <CardFooter className="flex gap-2 border-none bg-white m-0">
            <Button
              variant="outline"
              className="flex-1 border-slate-300 mb-5 font-bold text-xs"
            >
              <User />
              Edit Profile
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
};

export { UserProfile1 };
