// src/components/pages/Community.tsx

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Plus, Search, Users } from "lucide-react";

export default function Community() {
  return (
    <div className="flex gap-6 p-6">
      {/* Main Content */}
      <div className="flex-1 min-w-0">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Community</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Connect and collaborate with your peers
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Add Member
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="rounded-xl border bg-card p-4">
            <p className="text-sm text-muted-foreground">Total Members</p>
            <p className="text-2xl font-bold mt-1">2,847</p>
            <p className="text-xs text-green-500 mt-1">+12% this month</p>
          </div>
          <div className="rounded-xl border bg-card p-4">
            <p className="text-sm text-muted-foreground">Active Today</p>
            <p className="text-2xl font-bold mt-1">1,234</p>
            <p className="text-xs text-green-500 mt-1">+5% today</p>
          </div>
          <div className="rounded-xl border bg-card p-4">
            <p className="text-sm text-muted-foreground">Total Groups</p>
            <p className="text-2xl font-bold mt-1">48</p>
            <p className="text-xs text-green-500 mt-1">+3 new</p>
          </div>
          <div className="rounded-xl border bg-card p-4">
            <p className="text-sm text-muted-foreground">Discussions</p>
            <p className="text-2xl font-bold mt-1">9,621</p>
            <p className="text-xs text-green-500 mt-1">+8% this week</p>
          </div>
        </div>

        {/* Tabs + Table */}
        <div className="rounded-xl border bg-card">
          <Tabs defaultValue="all">
            <div className="flex items-center justify-between px-4 pt-4 pb-0">
              <TabsList>
                <TabsTrigger value="all">All Members</TabsTrigger>
                <TabsTrigger value="moderators">Moderators</TabsTrigger>
              </TabsList>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    className="pl-8 pr-3 py-1.5 text-sm rounded-md border bg-background focus:outline-none w-52"
                    placeholder="Search members..."
                  />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm hover:bg-accent">
                    All Roles
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Admin</DropdownMenuItem>
                    <DropdownMenuItem>Moderator</DropdownMenuItem>
                    <DropdownMenuItem>Member</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* All Members Tab */}
            <TabsContent value="all" className="mt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Member</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Contributions</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>SA</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">Sarah Anderson</p>
                          <p className="text-xs text-muted-foreground">sarah@example.com</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="secondary">Admin</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground">Jan 15, 2024</TableCell>
                    <TableCell><Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge></TableCell>
                    <TableCell className="text-sm">245</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-md p-1 hover:bg-accent">
                          <MoreHorizontal className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Edit Role</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>MK</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">Michael Kim</p>
                          <p className="text-xs text-muted-foreground">michael@example.com</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="secondary">Moderator</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground">Feb 3, 2024</TableCell>
                    <TableCell><Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge></TableCell>
                    <TableCell className="text-sm">189</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-md p-1 hover:bg-accent">
                          <MoreHorizontal className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Edit Role</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>EP</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">Emily Parker</p>
                          <p className="text-xs text-muted-foreground">emily@example.com</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="secondary">Member</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground">Mar 22, 2024</TableCell>
                    <TableCell><Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Away</Badge></TableCell>
                    <TableCell className="text-sm">87</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-md p-1 hover:bg-accent">
                          <MoreHorizontal className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Edit Role</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>DJ</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">David Johnson</p>
                          <p className="text-xs text-muted-foreground">david@example.com</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="secondary">Member</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground">Apr 10, 2024</TableCell>
                    <TableCell><Badge className="bg-gray-100 text-gray-500 hover:bg-gray-100">Inactive</Badge></TableCell>
                    <TableCell className="text-sm">34</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-md p-1 hover:bg-accent">
                          <MoreHorizontal className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Edit Role</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>LC</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">Lisa Chen</p>
                          <p className="text-xs text-muted-foreground">lisa@example.com</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="secondary">Moderator</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground">May 5, 2024</TableCell>
                    <TableCell><Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge></TableCell>
                    <TableCell className="text-sm">312</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-md p-1 hover:bg-accent">
                          <MoreHorizontal className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Edit Role</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TabsContent>

            {/* Moderators Tab */}
            <TabsContent value="moderators" className="mt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Member</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Contributions</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>MK</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">Michael Kim</p>
                          <p className="text-xs text-muted-foreground">michael@example.com</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="secondary">Moderator</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground">Feb 3, 2024</TableCell>
                    <TableCell><Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge></TableCell>
                    <TableCell className="text-sm">189</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-md p-1 hover:bg-accent">
                          <MoreHorizontal className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Edit Role</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback>LC</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">Lisa Chen</p>
                          <p className="text-xs text-muted-foreground">lisa@example.com</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="secondary">Moderator</Badge></TableCell>
                    <TableCell className="text-sm text-muted-foreground">May 5, 2024</TableCell>
                    <TableCell><Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge></TableCell>
                    <TableCell className="text-sm">312</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-md p-1 hover:bg-accent">
                          <MoreHorizontal className="w-4 h-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Edit Role</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-72 shrink-0 flex flex-col gap-4">

        {/* Top Groups */}
        <div className="rounded-xl border bg-card p-4">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-muted-foreground" />
            <h2 className="font-semibold text-sm">Top Groups</h2>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">WD</div>
                <div>
                  <p className="text-sm font-medium">Web Development</p>
                  <p className="text-xs text-muted-foreground">342 members</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs">Active</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center">UI</div>
                <div>
                  <p className="text-sm font-medium">UI/UX Design</p>
                  <p className="text-xs text-muted-foreground">289 members</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs">Active</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-orange-100 text-orange-700 text-xs font-bold flex items-center justify-center">DS</div>
                <div>
                  <p className="text-sm font-medium">Data Science</p>
                  <p className="text-xs text-muted-foreground">198 members</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs">Active</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-green-100 text-green-700 text-xs font-bold flex items-center justify-center">MB</div>
                <div>
                  <p className="text-sm font-medium">Mobile Dev</p>
                  <p className="text-xs text-muted-foreground">156 members</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs">Active</Badge>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border bg-card p-4">
          <h2 className="font-semibold text-sm mb-4">Recent Activity</h2>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-2">
              <Avatar className="w-7 h-7 shrink-0">
                <AvatarFallback className="text-xs">S</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xs"><span className="font-medium">Sarah</span> posted in Web Development</p>
                <p className="text-xs text-muted-foreground">2 min ago</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Avatar className="w-7 h-7 shrink-0">
                <AvatarFallback className="text-xs">M</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xs"><span className="font-medium">Michael</span> joined UI/UX Design</p>
                <p className="text-xs text-muted-foreground">15 min ago</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Avatar className="w-7 h-7 shrink-0">
                <AvatarFallback className="text-xs">E</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xs"><span className="font-medium">Emily</span> commented on a post</p>
                <p className="text-xs text-muted-foreground">1 hr ago</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Avatar className="w-7 h-7 shrink-0">
                <AvatarFallback className="text-xs">L</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xs"><span className="font-medium">Lisa</span> created a new discussion</p>
                <p className="text-xs text-muted-foreground">3 hr ago</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
