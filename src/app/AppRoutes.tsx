import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import routes from './routes';
import { ProtectedRoute } from '../widgets/ProtectedRoute/ProtectedRoute';
import { ErrorMessage } from '../widgets/ErrorMessage/ErrorMessage';
import { SignIn } from '../features/auth/SingIn';
import { SkillPage } from '../pages/Skill';
import { MainCatalog } from '../pages/MainCatalog/MainCatalog';
import { CategoriesList } from '../pages/CategoriesList/CategoriesList';
import { SearchResult } from '../pages/SearchResult/SearchResult';
import { About } from '../pages/About/About';
import { AuthProposal } from '../widgets/AuthProposal/AuthProposal';
import { SwapProposal } from '../features/swapProposal/SwapProposal';
import { UserCabinet } from '../pages/Profile/UserCabinet';
import { Favorite } from '../pages/Favorite/Favorite';
import UserCreation from '../pages/UserCreation/UserCreation';
import { SkillCreation } from '../pages/SkillCreation/SkillCreation';

export const AppRoutes = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const backgroundLocation = location.state?.background;

  return (
    <>
      <Routes location={backgroundLocation || location}>
        <Route path={routes.home} element={<MainCatalog />} />
        <Route path={routes.about} element={<About />} />
        <Route path={routes.search} element={<SearchResult />} />
        <Route
          path={routes.loginRequest}
          element={
            <ProtectedRoute onlyUnAuth>
              <AuthProposal />
            </ProtectedRoute>
          }
        />
        <Route
          path={routes.favorites}
          element={
            <ProtectedRoute>
              <Favorite />
            </ProtectedRoute>
          }
        />
        <Route path={routes.currentSkill}>
          <Route index element={<SkillPage />} />
        </Route>
        <Route path={routes.login}>
          <Route
            index
            element={
              <ProtectedRoute onlyUnAuth>
                <SignIn />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path={routes.create}>
          <Route
            index
            element={
              <ProtectedRoute onlyUnAuth>
                <UserCreation />
              </ProtectedRoute>
            }
          />
          <Route
            path={routes.newSkill}
            element={
              <ProtectedRoute onlyUnAuth>
                <SkillCreation />
              </ProtectedRoute>
            }
          />
          {/* <Route
            path={routes.skillPreview}
            element={
              <ProtectedRoute>
                <Modal onClose={() => navigate(-1)}>
                  <SkillPreview /> // Страница c проектом нового скилла
                </Modal>
              </ProtectedRoute>
            }
          /> */}
          {/* <Route
            path={routes.creationComplete}
            element={
              <ProtectedRoute>
                <Modal onClose={() => navigate(-1)}>
                  <></> // Успешное создание скилла
                </Modal>
              </ProtectedRoute>
            }
          /> */}
        </Route>
        
        {/* <Route
          path={routes.messages}
          element={
            <ProtectedRoute>
              <Modal onClose={() => navigate(-1)}>
                <MessageBoard /> // Страница c сообщениями
              </Modal>
            </ProtectedRoute>
          }
        /> */}
        <Route
          path={routes.profile}
          element={
            <ProtectedRoute>
              <UserCabinet />
            </ProtectedRoute>
          }
        />
        <Route
          path='*'
          element={
            <ErrorMessage
              code={404}
              onReport={() => {}}
              onHome={() => {
                navigate(routes.home);
              }}
            />
          }
        />
      </Routes>
      {backgroundLocation && (
        <Routes>
          <Route path={routes.currentSkill} element={<SkillPage />} />

          <Route path={routes.allSkills} element={<CategoriesList />} />

          <Route
            path={routes.swapRequestAbsolute}
            element={
              <ProtectedRoute>
                <SwapProposal />
              </ProtectedRoute>
            }
          />
        </Routes>
      )}
    </>
  );
};
