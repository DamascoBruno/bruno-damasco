import React from "react";
import {
  Activity,
  Bot,
  Box,
  CheckCircle2,
  Code2,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  HardDrive,
  Layers,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
  Workflow,
} from "lucide-react";

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = "w-6 h-6" }: TechIconProps) {
  switch (iconKey) {
    case "python":
      return <Code2 className={className} />;
    case "fastapi":
      return <Server className={className} />;
    case "pydantic":
      return <ShieldCheck className={className} />;
    case "sqlalchemy":
      return <Layers className={className} />;
    case "postgres":
      return <Database className={className} />;
    case "redis":
      return <Workflow className={className} />;
    case "gemini":
      return <Sparkles className={className} />;
    case "structured":
      return <FileCode2 className={className} />;
    case "evals":
      return <CheckCircle2 className={className} />;
    case "hitl":
      return <UserCheck className={className} />;
    case "fft":
      return <Activity className={className} />;
    case "api":
      return <Network className={className} />;
    case "docker":
      return <Box className={className} />;
    case "storage":
      return <HardDrive className={className} />;
    case "pytest":
      return <FlaskConical className={className} />;
    case "actions":
      return <Bot className={className} />;
    case "nextjs":
      return <Terminal className={className} />;
    case "git":
      return <GitBranch className={className} />;
    default:
      return <Code2 className={className} />;
  }
}
