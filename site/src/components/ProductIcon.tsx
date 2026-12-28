import React from 'react';
import {
  Activity,
  FileStack,
  Sparkles,
  IdCard,
  PanelRight,
  Presentation,
  ScanText,
  FormInput,
} from 'lucide-react';
import type { Product } from '../types';

interface ProductIconProps {
  icon: Product['icon'];
}

export const ProductIcon: React.FC<ProductIconProps> = ({ icon }) => {
  const iconClass = 'h-5 w-5';

  switch (icon) {
    case 'coinpulse':
      return <Activity className={iconClass} />;
    case 'pdf':
      return <FileStack className={iconClass} />;
    case 'snappolish':
      return <Sparkles className={iconClass} />;
    case 'idsheet':
      return <IdCard className={iconClass} />;
    case 'docktray':
      return <PanelRight className={iconClass} />;
    case 'markcast':
      return <Presentation className={iconClass} />;
    case 'snaptext':
      return <ScanText className={iconClass} />;
    case 'quickfill':
      return <FormInput className={iconClass} />;
  }
};
