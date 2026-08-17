import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const RoundedTooltipDemo = () => {
  return (
     <Tooltip>
      <TooltipTrigger>
        <Button variant='outline'>
          Rounded
        </Button>
      </TooltipTrigger>
      <TooltipContent className='rounded-full'>
        This tooltip is rounded
      </TooltipContent>
    </Tooltip>
  );
};

export default RoundedTooltipDemo;
