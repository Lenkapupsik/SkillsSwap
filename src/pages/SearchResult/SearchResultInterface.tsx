import { Button } from '../../shared/ui/Button/Button';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import { type TUser } from '../../widgets/FiltersPanel';

import { useNavigate, useSearchParams } from 'react-router-dom';
import { Sort } from '../../shared/assets/icons';

type SearchResultInterfaceProps = {
  users: TUser[];
};

export const SearchResultInterface = ({
  users
}: SearchResultInterfaceProps) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const handleSortNewest = () => {
    const currentSort = searchParams.get('sort');
    if (currentSort === 'date') {
      searchParams.delete('sort');
    } else {
      searchParams.set('sort', 'date');
    }
    setSearchParams(searchParams);
  };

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
        <Button type='button' variant='tertiary' onClick={handleSortNewest}>
          <Sort /> Сначала новые
        </Button>
      </CardCatalog>
    </div>
  );
};
