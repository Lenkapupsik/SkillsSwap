import styles from './SearchResultInterface.module.css';

import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import { Button } from '../../shared/ui/Button/Button';
import { type TUser } from '../../widgets/FiltersPanel';

import { useNavigate } from 'react-router-dom';
import { Sort } from '../../shared/assets/icons';

type SearchResultInterfaceProps = {
  users: TUser[];
};

export const SearchResultInterface = ({
  users
}: SearchResultInterfaceProps) => {
  const navigate = useNavigate();

  return (
    <div>
      <CardCatalog
        title={`Подходящие предложения: ${users.length > 0 ? users.length : 0}`}
        direction='vertical'
        users={users}
        isInfinite={true}
        initialItemCount={9}
        onDetails={(id) => {
          navigate(`/skill/${id}`);
        }}
      >
        <Button type='button' variant='tertiary'>
          <Sort /> Сначала новые
        </Button>
      </CardCatalog>
    </div>
  );
};
