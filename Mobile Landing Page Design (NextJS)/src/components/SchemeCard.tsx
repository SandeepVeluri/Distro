import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { TrendingUp, Shield, BarChart3, CheckCircle2, MousePointerClick } from "lucide-react";

interface SchemeCardProps {
  name: string;
  category: string;
  risk: 'Low' | 'Moderate' | 'High';
  returns: string;
  minAmount: string;
  icon: 'growth' | 'stable' | 'balanced';
  isSelected?: boolean;
  onSelect?: () => void;
  disabled?: boolean;
}

export function SchemeCard({ name, category, risk, returns, minAmount, icon, isSelected, onSelect, disabled }: SchemeCardProps) {
  const iconMap = {
    growth: TrendingUp,
    stable: Shield,
    balanced: BarChart3,
  };

  const Icon = iconMap[icon];

  const riskColorMap = {
    Low: 'bg-green-100 text-green-800 border-green-200',
    Moderate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    High: 'bg-orange-100 text-orange-800 border-orange-200',
  };

  return (
    <Card 
      className={`transition-all cursor-pointer bg-white ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl'
      } ${
        isSelected ? 'border-2 border-primary shadow-xl' : 'shadow-md'
      }`}
      onClick={() => !disabled && onSelect?.()}
    >
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge variant="outline" className={riskColorMap[risk]}>
              {risk} Risk
            </Badge>
            {!disabled && (
              <Badge variant="secondary" className="text-xs">
                <MousePointerClick className="w-3 h-3 mr-1" />
                1 click
              </Badge>
            )}
          </div>
        </div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle>{name}</CardTitle>
            <CardDescription>{category}</CardDescription>
          </div>
          {isSelected && (
            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground text-sm">Expected Returns</span>
            <span className="text-green-600">{returns}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground text-sm">Min. Investment</span>
            <span>{minAmount}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
