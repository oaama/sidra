
"use client";

import React, { useState, useEffect } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertCircle, Plus, Trash2 } from "lucide-react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function TasksPage() {
  const { user, loading } = useMockAuth();
  const { t, dir } = useLanguage();
  const router = useRouter();
  const [tasks, setTasks] = useState<any[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", priority: "MEDIUM", deadline: "" });

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    const savedTasks = localStorage.getItem("sidra-tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      const defaultTasks = [
        { id: 1, title: "Design Landing Page", status: "IN_PROGRESS", priority: "HIGH", deadline: "2024-05-20" },
        { id: 2, title: "Translate Manifesto", status: "TODO", priority: "MEDIUM", deadline: "2024-05-25" },
        { id: 3, title: "Code AI Integration", status: "COMPLETED", priority: "HIGH", deadline: "2024-05-15" },
      ];
      setTasks(defaultTasks);
      localStorage.setItem("sidra-tasks", JSON.stringify(defaultTasks));
    }
  }, []);

  const saveTasks = (updatedTasks: any[]) => {
    setTasks(updatedTasks);
    localStorage.setItem("sidra-tasks", JSON.stringify(updatedTasks));
  };

  const handleAddTask = () => {
    if (!newTask.title) return;
    const task = {
      id: Date.now(),
      title: newTask.title,
      status: "TODO",
      priority: newTask.priority,
      deadline: newTask.deadline || "TBD"
    };
    saveTasks([...tasks, task]);
    setNewTask({ title: "", priority: "MEDIUM", deadline: "" });
    setIsDialogOpen(false);
  };

  const deleteTask = (id: number) => {
    saveTasks(tasks.filter(t => t.id !== id));
  };

  const moveTask = (id: number, newStatus: string) => {
    saveTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  if (loading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Loading Tasks...</div>;
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "COMPLETED": return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "IN_PROGRESS": return <Clock className="h-4 w-4 text-blue-500" />;
      default: return <AlertCircle className="h-4 w-4 text-orange-500" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "HIGH": return <Badge variant="destructive">{t("tasks.high")}</Badge>;
      case "MEDIUM": return <Badge variant="secondary">{t("tasks.medium")}</Badge>;
      default: return <Badge variant="outline">{t("tasks.low")}</Badge>;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/20 text-foreground" dir={dir}>
        <DashboardSidebar />
        <SidebarInset className="flex flex-col min-w-0">
          <DashboardHeader title={t("tasks.title")} user={user} />
          
          <main className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-headline font-bold text-primary">{t("tasks.title")}</h1>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary flex gap-2">
                    <Plus size={18} />
                    {t("tasks.add")}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t("tasks.add")}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label>{t("freelance.job_title")}</Label>
                      <Input value={newTask.title} onChange={(e) => setNewTask({...newTask, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label>{t("tasks.priority")}</Label>
                      <Select value={newTask.priority} onValueChange={(val) => setNewTask({...newTask, priority: val})}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="LOW">{t("tasks.low")}</SelectItem>
                          <SelectItem value="MEDIUM">{t("tasks.medium")}</SelectItem>
                          <SelectItem value="HIGH">{t("tasks.high")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>{t("tasks.deadline")}</Label>
                      <Input type="date" value={newTask.deadline} onChange={(e) => setNewTask({...newTask, deadline: e.target.value})} />
                    </div>
                    <Button onClick={handleAddTask} className="w-full bg-primary">{t("tasks.add")}</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['TODO', 'IN_PROGRESS', 'COMPLETED'].map((status) => (
                <div key={status} className="space-y-4">
                  <div className="flex items-center justify-between px-2">
                    <h2 className="font-bold text-muted-foreground uppercase text-xs tracking-widest">
                      {t(`tasks.${status.toLowerCase()}`)}
                    </h2>
                    <Badge variant="outline" className="rounded-full">
                      {tasks.filter(t => t.status === status).length}
                    </Badge>
                  </div>
                  
                  <div className="space-y-3 min-h-[100px] p-2 bg-muted/30 rounded-xl border border-dashed border-border/50">
                    {tasks.filter(t => t.status === status).map(task => (
                      <Card key={task.id} className="shadow-sm border-primary/5 hover:border-primary/20 transition-all">
                        <CardContent className="p-4 space-y-3">
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="font-medium text-sm leading-tight">{task.title}</h3>
                            <div className="flex gap-1 shrink-0">
                              <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => deleteTask(task.id)}>
                                <Trash2 size={12} />
                              </Button>
                              {getStatusIcon(task.status)}
                            </div>
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-muted-foreground">
                            {getPriorityBadge(task.priority)}
                            <span className="flex items-center gap-1">
                              <Clock size={12} />
                              {task.deadline}
                            </span>
                          </div>
                          <div className="flex gap-1 pt-2">
                            {status !== "TODO" && <Button size="sm" variant="outline" className="h-6 text-[9px] px-2" onClick={() => moveTask(task.id, "TODO")}>Todo</Button>}
                            {status !== "IN_PROGRESS" && <Button size="sm" variant="outline" className="h-6 text-[9px] px-2" onClick={() => moveTask(task.id, "IN_PROGRESS")}>In Progress</Button>}
                            {status !== "COMPLETED" && <Button size="sm" variant="outline" className="h-6 text-[9px] px-2" onClick={() => moveTask(task.id, "COMPLETED")}>Complete</Button>}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
