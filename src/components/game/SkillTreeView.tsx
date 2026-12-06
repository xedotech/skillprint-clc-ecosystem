import { SkillTree, SkillNode } from "@/data/user";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SkillTreeViewProps {
  skillTree: SkillTree;
  onNodeSelect: (nodeId: string) => void;
}

export const SkillTreeView = ({ skillTree, onNodeSelect }: SkillTreeViewProps) => {
  return (
    <Card className="glass-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="text-3xl">{skillTree.icon}</div>
        <div>
          <h3 className="text-xl font-bold">{skillTree.name}</h3>
          <p className="text-sm text-muted-foreground">{skillTree.category}</p>
        </div>
        <div className="ml-auto text-right">
          <div className="text-sm text-muted-foreground">Progress</div>
          <div className="text-2xl font-bold text-primary">{skillTree.progress}%</div>
        </div>
      </div>

      <div className="space-y-4">
        {skillTree.nodes.map((node, index) => (
          <SkillNodeCard 
            key={node.id} 
            node={node} 
            isFirst={index === 0}
            onSelect={onNodeSelect}
          />
        ))}
      </div>
    </Card>
  );
};

interface SkillNodeCardProps {
  node: SkillNode;
  isFirst: boolean;
  onSelect: (nodeId: string) => void;
}

const SkillNodeCard = ({ node, isFirst, onSelect }: SkillNodeCardProps) => {
  return (
    <div className="relative">
      {!isFirst && (
        <div className="absolute left-6 -top-4 w-0.5 h-4 bg-border" />
      )}
      
      <Card className={`p-4 transition-all hover:scale-105 ${
        !node.isUnlocked ? 'opacity-50 grayscale' : 
        node.isCompleted ? 'border-green-500 bg-green-500/5' : 
        'border-primary bg-primary/5'
      }`}>
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
            node.isCompleted ? 'bg-green-500 text-white' : 
            node.isUnlocked ? 'bg-primary text-white' : 
            'bg-muted text-muted-foreground'
          }`}>
            {node.isCompleted ? '✓' : node.isUnlocked ? '⚡' : '🔒'}
          </div>
          
          <div className="flex-1">
            <h4 className="font-semibold">{node.name}</h4>
            <p className="text-sm text-muted-foreground">{node.description}</p>
            
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className="text-xs">
                XP: +{node.rewards.xp}
              </Badge>
              <Badge variant="outline" className="text-xs">
                ClC: +{node.rewards.clc}
              </Badge>
            </div>
          </div>
          
          <Button
            onClick={() => onSelect(node.id)}
            disabled={!node.isUnlocked || node.isCompleted}
            variant={node.isCompleted ? "outline" : "default"}
            size="sm"
          >
            {node.isCompleted ? 'Completed' : node.isUnlocked ? 'Start' : 'Locked'}
          </Button>
        </div>
      </Card>
    </div>
  );
};