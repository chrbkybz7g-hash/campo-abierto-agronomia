import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Brain,
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  ExternalLink,
  Eye,
  Flame,
  GraduationCap,
  Instagram,
  LogIn,
  LogOut,
  MessageCircleQuestion,
  Moon,
  PenSquare,
  Search,
  Share2,
  ShieldCheck,
  Sprout,
  Sun,
  X
} from 'lucide-react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
  type Unsubscribe
} from 'firebase/firestore';
import {
  auth,
  db,
  getStandaloneBrowserUrl,
  handleFirestoreError,
  OperationType,
  signInWithGooglePopup,
  signOutUser
} from './firebase';
import {
  AGRONOMY_AREAS,
  RESOURCE_TYPES,
  type ActiveTab,
  type AgronomyArea,
  type Answer,
  type Article,
  type Calculation,
  type Course,
  type CourseContentOverride,
  type DifficultyLevel,
  type FlashcardItem,
  type Question,
  type ResourceType,
  type SiteConfig,
  type StudyDeckRecord
} from './types';
import { PensumExplorer, ResourceTypeBadge } from './components/PensumExplorer';
import { AgronomyDiagram, pickDiagramId } from './components/AgronomyDiagram';
import { getCourseVisual } from './courseVisuals';
import { GlobalSearchBar } from './components/GlobalSearchBar';
import { DailyLearningHub } from './components/DailyLearningHub';
import {
  computeStreakStats,
  loadLearningProgress,
  mergeLearningProgress,
  recordDailyActivity,
  saveLearningProgress,
  type LastLearningPosition,
  type LearningProgressState
} from './utils/learningProgress';

const FieldTools = React.lazy(() => import('./components/FieldTools').then((m) => ({ default: m.FieldTools })));
const CommunityQA = React.lazy(() => import('./components/CommunityQA').then((m) => ({ default: m.CommunityQA })));
const PublishStudio = React.lazy(() => import('./components/PublishStudio').then((m) => ({ default: m.PublishStudio })));
const SlideDeckViewer = React.lazy(() => import('./components/SlideDeckViewer').then((m) => ({ default: m.SlideDeckViewer })));
const StudyStudio = React.lazy(() => import('./components/StudyStudio').then((m) => ({ default: m.StudyStudio })));
const AdminStudio = React.lazy(() => import('./components/AdminStudio').then((m) => ({ default: m.AdminStudio })));

const ADMIN_EMAIL = 'byronrodolfocolindres@gmail.com';

const DEFAULT_SITE_CONFIG: SiteConfig = {
  heroKicker: 'CampoAbierto · Agronomía Universitaria · Guatemala',
  heroTitle: 'Domina la agronomía paso a paso: desde fundamentos básicos hasta nivel técnico avanzado',
  heroLead:
    'Un espacio abierto para estudiar, repasar y enseñar agronomía aplicada a Guatemala con rigor universitario, mapas interactivos en cada módulo, calculadoras de campo y foros técnicos.',
  heroImage: '/images/agro-guatemala-hero.jpg',
  announcementBanner: '',
  instagramTitle: '¿Vienes desde Instagram para aprender más o resolver una duda?',
  instagramSubtitle:
    'Revisa videos, presentaciones, ejercicios prácticos o abre un tema en nuestros foros de agronomía.'
};

function resolveMaterialHref(url?: string): string | null {
  if (!url) return null;
  if (url.startsWith('https://agroestudiante-umg.cloud.run/materials/')) {
    return url.replace('https://agroestudiante-umg.cloud.run', '');
  }
  return url;
}

function extractYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '').trim();
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return url;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('guias');
  const [user, setUser] = useState<User | null>(null);
  const [authNotice, setAuthNotice] = useState<string>('');
  const [needsExternalAuth, setNeedsExternalAuth] = useState(false);
  const [toast, setToast] = useState<string>('');

  // Public Firestore collections
  const [courses, setCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [publicArticles, setPublicArticles] = useState<Article[]>([]);
  const [articlesLoading, setArticlesLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [publicDecks, setPublicDecks] = useState<StudyDeckRecord[]>([]);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [courseOverrides, setCourseOverrides] = useState<Record<string, CourseContentOverride>>({});

  // Admin & Visitor Preview mode
  const [previewAsVisitor, setPreviewAsVisitor] = useState(false);
  const [adminTargetCourseId, setAdminTargetCourseId] = useState<string | undefined>(undefined);
  const isAdminUser = Boolean(
    user?.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL
  );
  const effectiveIsAdmin = isAdminUser && !previewAsVisitor;

  // Owner-scoped Firestore collections (loaded strictly after onAuthStateChanged)
  const [myArticles, setMyArticles] = useState<Article[]>([]);
  const [myCalculations, setMyCalculations] = useState<Calculation[]>([]);
  const [myDecks, setMyDecks] = useState<StudyDeckRecord[]>([]);

  // Library filters & reader state
  const [guideSearch, setGuideSearch] = useState('');
  const [guideArea, setGuideArea] = useState<string>('Todas');
  const [guideType, setGuideType] = useState<'todos' | ResourceType>('todos');
  const [guideCycle, setGuideCycle] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [pendingCourseForPensum, setPendingCourseForPensum] = useState<Course | null>(null);
  const [pendingModuleIdxForPensum, setPendingModuleIdxForPensum] = useState<number | null>(null);
  const [learningProgress, setLearningProgress] = useState<LearningProgressState>(() =>
    loadLearningProgress()
  );
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('campoabierto_theme_v1') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    saveLearningProgress(learningProgress);
  }, [learningProgress]);

  useEffect(() => {
    const theme = darkMode ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem('campoabierto_theme_v1', theme);
    } catch {
      // ignore
    }
  }, [darkMode]);

  // Cross-tab prefill helpers
  const [prefillCourse, setPrefillCourse] = useState<Course | null>(null);
  const [prefillResourceType, setPrefillResourceType] = useState<ResourceType | null>(null);
  const [qaPrefillArea, setQaPrefillArea] = useState<AgronomyArea | undefined>(undefined);
  const [qaPrefillCourse, setQaPrefillCourse] = useState<string | undefined>(undefined);
  const [qaPrefillTopic, setQaPrefillTopic] = useState<string | undefined>(undefined);
  const [studyPrefillArea, setStudyPrefillArea] = useState<AgronomyArea | undefined>(undefined);
  const [studyPrefillCourse, setStudyPrefillCourse] = useState<string | undefined>(undefined);
  const [studyPrefillArticle, setStudyPrefillArticle] = useState<Article | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? '' : current));
    }, 3400);
  }, []);

  // Scroll to top cleanly on every top-level tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeTab]);

  // Escape key & background scroll lock for full-screen resource reader
  useEffect(() => {
    if (!readingArticle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setReadingArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [readingArticle]);

  // Fast same-origin catalog hydration (backed directly by Firestore on server.js)
  useEffect(() => {
    let cancelled = false;
    fetch('/api/catalog')
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            courses?: Course[];
            articles?: Article[];
            questions?: Question[];
            answers?: Answer[];
            studyDecks?: StudyDeckRecord[];
            siteConfig?: Partial<SiteConfig> | null;
            courseContentOverrides?: CourseContentOverride[];
          } | null
        ) => {
          if (cancelled || !data) return;
          if (Array.isArray(data.courses) && data.courses.length > 0) {
            setCourses(data.courses);
            setCoursesLoading(false);
          }
          if (Array.isArray(data.articles) && data.articles.length > 0) {
            setPublicArticles(data.articles);
            setArticlesLoading(false);
          }
          if (Array.isArray(data.questions)) {
            setQuestions(data.questions);
          }
          if (Array.isArray(data.answers)) {
            setAnswers(data.answers);
          }
          if (Array.isArray(data.studyDecks)) {
            setPublicDecks(data.studyDecks);
          }
          if (data.siteConfig) {
            setSiteConfig((prev) => ({ ...prev, ...data.siteConfig }));
          }
          if (Array.isArray(data.courseContentOverrides)) {
            const mapped: Record<string, CourseContentOverride> = {};
            data.courseContentOverrides.forEach((ov) => {
              if (ov.courseKey) mapped[ov.courseKey.toLowerCase()] = ov;
            });
            setCourseOverrides(mapped);
          }
        }
      )
      .catch(() => {
        fetch('/api/bootstrap', { method: 'POST' }).catch(() => {});
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Public real-time Firestore listeners (live updates when browser can reach Firestore directly)
  useEffect(() => {
    const onPublicListenerError = (err: unknown, path: string) => {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'permission-denied') {
        handleFirestoreError(err, OperationType.LIST, path);
      } else {
        console.warn(`Live sync paused for ${path}; using server catalog.`, err);
      }
    };

    const unsubCourses = onSnapshot(
      collection(db, 'courses'),
      (snap) => {
        if (snap.empty && snap.metadata.fromCache) return;
        const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Course, 'id'>) }));
        if (list.length > 0) setCourses(list);
        setCoursesLoading(false);
      },
      (err) => {
        setCoursesLoading(false);
        onPublicListenerError(err, 'courses');
      }
    );

    const unsubArticles = onSnapshot(
      query(collection(db, 'articles'), where('published', '==', true)),
      (snap) => {
        if (snap.empty && snap.metadata.fromCache) return;
        const list = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<Article, 'id'>) }))
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        if (list.length > 0) setPublicArticles(list);
        setArticlesLoading(false);
      },
      (err) => {
        setArticlesLoading(false);
        onPublicListenerError(err, 'articles');
      }
    );

    const unsubQuestions = onSnapshot(
      query(collection(db, 'questions'), where('isPublic', '==', true)),
      (snap) => {
        if (snap.empty && snap.metadata.fromCache) return;
        const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Question, 'id'>) }));
        setQuestions(list);
      },
      (err) => onPublicListenerError(err, 'questions')
    );

    const unsubAnswers = onSnapshot(
      collection(db, 'answers'),
      (snap) => {
        if (snap.empty && snap.metadata.fromCache) return;
        const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Answer, 'id'>) }));
        setAnswers(list);
      },
      (err) => onPublicListenerError(err, 'answers')
    );

    const unsubPublicDecks = onSnapshot(
      query(collection(db, 'studyDecks'), where('isPublic', '==', true)),
      (snap) => {
        if (snap.empty && snap.metadata.fromCache) return;
        const list = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<StudyDeckRecord, 'id'>)
        }));
        setPublicDecks(list);
      },
      (err) => onPublicListenerError(err, 'studyDecks')
    );

    const unsubSiteConfig = onSnapshot(
      doc(db, 'siteConfig', 'main'),
      (snap) => {
        if (snap.exists()) {
          setSiteConfig((prev) => ({ ...prev, ...(snap.data() as Partial<SiteConfig>) }));
        }
      },
      (err) => onPublicListenerError(err, 'siteConfig/main')
    );

    const unsubCourseContent = onSnapshot(
      collection(db, 'courseContent'),
      (snap) => {
        if (snap.empty && snap.metadata.fromCache) return;
        const mapped: Record<string, CourseContentOverride> = {};
        snap.docs.forEach((d) => {
          mapped[d.id.toLowerCase()] = {
            courseKey: d.id,
            ...(d.data() as Omit<CourseContentOverride, 'courseKey'>)
          };
        });
        setCourseOverrides(mapped);
      },
      (err) => onPublicListenerError(err, 'courseContent')
    );

    return () => {
      unsubCourses();
      unsubArticles();
      unsubQuestions();
      unsubAnswers();
      unsubPublicDecks();
      unsubSiteConfig();
      unsubCourseContent();
    };
  }, []);

  // Authenticated private/owner-scoped listeners strictly inside onAuthStateChanged
  useEffect(() => {
    let unsubMyArticles: Unsubscribe | null = null;
    let unsubMyCalcs: Unsubscribe | null = null;
    let unsubMyDecks: Unsubscribe | null = null;

    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      unsubMyArticles?.();
      unsubMyCalcs?.();
      unsubMyDecks?.();
      unsubMyArticles = null;
      unsubMyCalcs = null;
      unsubMyDecks = null;

      setUser(currentUser);
      if (!currentUser) {
        setMyArticles([]);
        setMyCalculations([]);
        setMyDecks([]);
        return;
      }

      setAuthNotice('');
      setNeedsExternalAuth(false);

      unsubMyArticles = onSnapshot(
        query(collection(db, 'articles'), where('ownerId', '==', currentUser.uid)),
        (snap) => {
          const list = snap.docs
            .map((d) => ({ id: d.id, ...(d.data() as Omit<Article, 'id'>) }))
            .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
          setMyArticles(list);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'articles')
      );

      unsubMyCalcs = onSnapshot(
        query(collection(db, 'calculations'), where('ownerId', '==', currentUser.uid)),
        (snap) => {
          const list = snap.docs
            .map((d) => ({ id: d.id, ...(d.data() as Omit<Calculation, 'id'>) }))
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
          setMyCalculations(list);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'calculations')
      );

      unsubMyDecks = onSnapshot(
        query(collection(db, 'studyDecks'), where('ownerId', '==', currentUser.uid)),
        (snap) => {
          const list = snap.docs
            .map((d) => ({ id: d.id, ...(d.data() as Omit<StudyDeckRecord, 'id'>) }))
            .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
          setMyDecks(list);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'studyDecks')
      );
    });

    return () => {
      unsubMyArticles?.();
      unsubMyCalcs?.();
      unsubMyDecks?.();
      unsubAuth();
    };
  }, []);

  // Cloud progress sync (ONLY runs when user is signed in; visitors stay 100% localStorage)
  const cloudSyncReadyRef = React.useRef(false);
  useEffect(() => {
    cloudSyncReadyRef.current = false;
    if (!user) return;
    let cancelled = false;
    (async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/user/progress', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as { progress?: Partial<LearningProgressState> | null };
        if (cancelled) return;
        if (data?.progress) {
          setLearningProgress((prev) => mergeLearningProgress(prev, data.progress));
        }
      } catch {
        // Offline or unreachable — keep local progress intact
      } finally {
        if (!cancelled) cloudSyncReadyRef.current = true;
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    if (!user || !cloudSyncReadyRef.current) return;
    const timer = window.setTimeout(async () => {
      try {
        const token = await user.getIdToken();
        await fetch('/api/user/progress', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(learningProgress)
        });
      } catch {
        // Keep local progress if cloud sync temporarily fails
      }
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [user, learningProgress]);

  const ensureAuthenticated = useCallback(async (): Promise<User | null> => {
    if (auth.currentUser) return auth.currentUser;
    const result = await signInWithGooglePopup();
    if (result.user) {
      setAuthNotice('');
      setNeedsExternalAuth(false);
      return result.user;
    }
    if (result.errorMessage) {
      setAuthNotice(result.errorMessage);
    }
    if (result.needsExternalBrowser) {
      setNeedsExternalAuth(true);
    }
    return null;
  }, []);

  const handleManualSignIn = async () => {
    const signedUser = await ensureAuthenticated();
    if (signedUser) {
      showToast(`Sesión iniciada como ${signedUser.displayName || signedUser.email}`);
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    showToast('Sesión cerrada correctamente.');
  };

  const handleCopyLink = async (customText?: string) => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(customText || 'Enlace copiado: listo para tu biografía o historia de Instagram.');
    } catch {
      showToast('Copia la URL desde la barra del navegador para compartirla en Instagram.');
    }
  };

  const openArticleReader = (art: Article) => {
    setShowSolution(false);
    setReadingArticle(art);
  };

  // Learning Resource CRUD
  const handleSaveArticle = async (
    payload: {
      resourceType: ResourceType;
      title: string;
      summary: string;
      body: string;
      solutionSteps: string;
      difficulty: DifficultyLevel;
      resourceUrl: string;
      area: AgronomyArea;
      cycle: number;
      courseName: string;
      instagramUrl: string;
      published: boolean;
    },
    editingId?: string
  ) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;

    const now = new Date().toISOString();
    try {
      if (editingId) {
        await updateDoc(doc(db, 'articles', editingId), {
          ...payload,
          updatedAt: now
        });
        showToast('Recurso actualizado correctamente.');
      } else {
        await addDoc(collection(db, 'articles'), {
          ...payload,
          ownerId: activeUser.uid,
          authorName: (activeUser.displayName || 'Estudiante de Agronomía').slice(0, 80),
          createdAt: now,
          updatedAt: now
        });
        showToast(payload.published ? '¡Recurso publicado en el aula!' : 'Borrador guardado.');
      }
    } catch (err) {
      handleFirestoreError(err, editingId ? OperationType.UPDATE : OperationType.CREATE, 'articles');
    }
  };

  const handleTogglePublish = async (article: Article) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;
    try {
      await updateDoc(doc(db, 'articles', article.id), {
        published: !article.published,
        updatedAt: new Date().toISOString()
      });
      showToast(article.published ? 'Recurso pasado a borrador.' : 'Recurso publicado.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `articles/${article.id}`);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;
    try {
      await deleteDoc(doc(db, 'articles', id));
      showToast('Recurso eliminado.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `articles/${id}`);
    }
  };

  // Calculations CRUD
  const handleSaveCalculation = async (payload: {
    toolType: 'fertilization' | 'irrigation';
    label: string;
    summary: string;
    crop: string;
    areaHa: number;
  }) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;
    try {
      await addDoc(collection(db, 'calculations'), {
        ...payload,
        ownerId: activeUser.uid,
        createdAt: new Date().toISOString()
      });
      showToast('Cálculo guardado en tu bitácora personal.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'calculations');
    }
  };

  const handleDeleteCalculation = async (id: string) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;
    try {
      await deleteDoc(doc(db, 'calculations', id));
      showToast('Registro eliminado de tu bitácora.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `calculations/${id}`);
    }
  };

  // Forum CRUD
  const handleCreateQuestion = async (payload: {
    topic: string;
    details: string;
    area: AgronomyArea;
    courseName: string;
    crop: string;
    instagramHandle: string;
  }) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;
    try {
      await addDoc(collection(db, 'questions'), {
        ...payload,
        isPublic: true,
        ownerId: activeUser.uid,
        authorName: (activeUser.displayName || 'Visitante').slice(0, 80),
        createdAt: new Date().toISOString()
      });
      showToast('¡Tema publicado en el foro! La comunidad ya puede responder.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'questions');
    }
  };

  const handleDeleteQuestion = async (id: string) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;
    try {
      await deleteDoc(doc(db, 'questions', id));
      showToast('Tema eliminado.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `questions/${id}`);
    }
  };

  const handleCreateAnswer = async (questionId: string, body: string) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;
    try {
      await addDoc(collection(db, 'answers'), {
        questionId,
        body,
        ownerId: activeUser.uid,
        authorName: (activeUser.displayName || 'Estudiante de Agronomía').slice(0, 80),
        createdAt: new Date().toISOString()
      });
      showToast('Respuesta publicada en el foro.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'answers');
    }
  };

  const handleDeleteAnswer = async (id: string) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;
    try {
      await deleteDoc(doc(db, 'answers', id));
      showToast('Respuesta eliminada.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `answers/${id}`);
    }
  };

  // Study Decks CRUD (Flashka mode)
  const handleSaveStudyDeck = async (payload: {
    title: string;
    area: AgronomyArea;
    courseName: string;
    sourceTitle: string;
    cards: FlashcardItem[];
    masteredCount: number;
    quizBestScore: number;
    isPublic: boolean;
  }) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;

    const trimmedCards = payload.cards.slice(0, 40).map((c) => ({
      id: c.id.slice(0, 40),
      front: c.front.slice(0, 220),
      back: c.back.slice(0, 360),
      hint: c.hint ? c.hint.slice(0, 140) : '',
      tag: c.tag ? c.tag.slice(0, 60) : ''
    }));
    const serialized = JSON.stringify(trimmedCards);
    if (serialized.length > 16000) {
      showToast('El mazo excede el tamaño permitido; reduce el texto de algunas tarjetas.');
      return;
    }

    const now = new Date().toISOString();
    try {
      await addDoc(collection(db, 'studyDecks'), {
        title: payload.title.slice(0, 140),
        area: payload.area,
        courseName: payload.courseName.slice(0, 140),
        sourceTitle: payload.sourceTitle.slice(0, 160),
        cardsJson: serialized,
        cardCount: trimmedCards.length,
        masteredCount: Math.min(payload.masteredCount, trimmedCards.length),
        quizBestScore: Math.max(0, Math.min(100, Math.round(payload.quizBestScore))),
        isPublic: payload.isPublic,
        ownerId: activeUser.uid,
        authorName: (activeUser.displayName || 'Estudiante de Agronomía').slice(0, 80),
        createdAt: now,
        updatedAt: now
      });
      showToast('¡Mazo de estudio guardado en tu cuenta!');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'studyDecks');
    }
  };

  const handleDeleteStudyDeck = async (id: string) => {
    const activeUser = await ensureAuthenticated();
    if (!activeUser) return;
    try {
      await deleteDoc(doc(db, 'studyDecks', id));
      showToast('Mazo eliminado.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `studyDecks/${id}`);
    }
  };

  useEffect(() => {
    setVisibleCount(12);
  }, [guideArea, guideType, guideCycle, guideSearch]);

  const filteredGuides = useMemo(() => {
    const q = guideSearch.trim().toLowerCase();
    return publicArticles
      .filter((a) => (guideArea === 'Todas' ? true : a.area === guideArea))
      .filter((a) => (guideType === 'todos' ? true : (a.resourceType || 'guia') === guideType))
      .filter((a) => (guideCycle === 0 ? true : a.cycle === guideCycle))
      .filter(
        (a) =>
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.body.toLowerCase().includes(q) ||
          (a.courseName || '').toLowerCase().includes(q)
      );
  }, [publicArticles, guideArea, guideType, guideCycle, guideSearch]);

  const streakStats = useMemo(
    () => computeStreakStats(learningProgress.activeDays, learningProgress.dailyActionsByDate),
    [learningProgress.activeDays, learningProgress.dailyActionsByDate]
  );

  const passedCourseIds = useMemo(() => {
    const set = new Set<string>(learningProgress.passedCourseIds);
    for (const d of myDecks) {
      const deckCourse = d.courseName;
      if (d.quizBestScore >= 70 && deckCourse) {
        const matched = courses.find(
          (c) => c.name.toLowerCase() === deckCourse.toLowerCase()
        );
        if (matched) set.add(matched.id);
      }
    }
    return Array.from(set);
  }, [learningProgress.passedCourseIds, myDecks, courses]);

  const handleMarkCoursePassed = useCallback(
    (course: Course, scorePct: number) => {
      setLearningProgress((prev) => {
        const nextPassed = prev.passedCourseIds.includes(course.id)
          ? prev.passedCourseIds
          : [...prev.passedCourseIds, course.id];
        const xpGain = prev.passedCourseIds.includes(course.id) ? 20 : 100;
        return recordDailyActivity(
          { ...prev, passedCourseIds: nextPassed },
          xpGain
        );
      });
      showToast(`¡Aprobaste ${course.name} con ${scorePct}%! (+100 XP)`);
      if (auth.currentUser) {
        const alreadySaved = myDecks.some(
          (d) =>
            d.courseName?.toLowerCase() === course.name.toLowerCase() &&
            d.quizBestScore >= 70
        );
        if (!alreadySaved) {
          const now = new Date().toISOString();
          addDoc(collection(db, 'studyDecks'), {
            title: `Aprobado: ${course.name}`.slice(0, 140),
            area: course.area,
            courseName: course.name.slice(0, 140),
            sourceTitle: `Prueba Corta (${scorePct}%)`,
            cardsJson: JSON.stringify([
              { id: `pass-${course.id}`, front: course.name, back: course.summary }
            ]),
            cardCount: 1,
            masteredCount: 1,
            quizBestScore: Math.max(70, Math.min(100, Math.round(scorePct))),
            isPublic: false,
            ownerId: auth.currentUser.uid,
            authorName: (auth.currentUser.displayName || 'Estudiante de Agronomía').slice(0, 80),
            createdAt: now,
            updatedAt: now
          }).catch(() => {
            // Keep session progress even on restricted network
          });
        }
      }
    },
    [myDecks, showToast]
  );

  const handleAnswerCheck = useCallback((checkId: string, optionIdx: number) => {
    setLearningProgress((prev) => {
      const isNew = prev.checkAnswers[checkId] === undefined;
      const nextChecks = { ...prev.checkAnswers, [checkId]: optionIdx };
      const updated = { ...prev, checkAnswers: nextChecks };
      return isNew
        ? recordDailyActivity(updated, 10)
        : { ...updated, updatedAt: new Date().toISOString() };
    });
  }, []);

  const handlePositionChange = useCallback((pos: LastLearningPosition) => {
    setLearningProgress((prev) => {
      const sameLast =
        prev.lastPosition?.courseId === pos.courseId &&
        prev.lastPosition?.moduleIdx === pos.moduleIdx &&
        prev.lastPosition?.moduleTitle === pos.moduleTitle;
      const existingPos = prev.courseModulePositions[pos.courseId];
      const existingVisited = prev.visitedUnitsByCourse[pos.courseId] || [];
      const alreadyVisited = existingVisited.includes(pos.moduleIdx);
      if (sameLast && existingPos === pos.moduleIdx && alreadyVisited) {
        return prev;
      }
      const nextVisited = alreadyVisited
        ? existingVisited
        : [...existingVisited, pos.moduleIdx].sort((a, b) => a - b).slice(0, 50);
      const nextState: LearningProgressState = {
        ...prev,
        courseModulePositions: {
          ...prev.courseModulePositions,
          [pos.courseId]: pos.moduleIdx
        },
        visitedUnitsByCourse: {
          ...prev.visitedUnitsByCourse,
          [pos.courseId]: nextVisited
        },
        lastPosition: pos,
        updatedAt: pos.updatedAt
      };
      return alreadyVisited ? nextState : recordDailyActivity(nextState, 5);
    });
  }, []);

  const handleSolveDailyChallenge = useCallback(
    (dateKey: string, xpGain: number) => {
      setLearningProgress((prev) => {
        if (prev.dailyChallengeSolvedDates.includes(dateKey)) return prev;
        return recordDailyActivity(
          {
            ...prev,
            dailyChallengeSolvedDates: [...prev.dailyChallengeSolvedDates, dateKey].slice(-400)
          },
          xpGain,
          dateKey
        );
      });
      showToast(`¡Reto diario registrado! +${xpGain} XP y racha actualizada.`);
    },
    [showToast]
  );

  const handleChangeDailyGoal = useCallback(
    (target: number) => {
      const clamped = Math.max(1, Math.min(15, Math.round(target)));
      setLearningProgress((prev) => ({
        ...prev,
        dailyGoalTarget: clamped,
        updatedAt: new Date().toISOString()
      }));
      showToast(`Meta diaria ajustada a ${clamped} actividades.`);
    },
    [showToast]
  );

  const handleRecordStudyActivity = useCallback((xpGain: number) => {
    setLearningProgress((prev) => recordDailyActivity(prev, xpGain));
  }, []);

  const handleResumeCourse = useCallback((course: Course, moduleIdx: number) => {
    setPendingCourseForPensum(course);
    setPendingModuleIdxForPensum(Math.max(0, moduleIdx));
    setActiveTab('pensum');
  }, []);

  const navItems: { id: ActiveTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    { id: 'guias', label: 'Aprender', shortLabel: 'Aprender', icon: <BookOpen size={16} /> },
    { id: 'pensum', label: 'Cursos', shortLabel: 'Cursos', icon: <GraduationCap size={16} /> },
    { id: 'estudio', label: 'Pruebas', shortLabel: 'Pruebas', icon: <Brain size={16} /> },
    { id: 'herramientas', label: 'Apps', shortLabel: 'Apps', icon: <Calculator size={16} /> },
    {
      id: 'consultas',
      label: 'Foros',
      shortLabel: 'Foros',
      icon: <MessageCircleQuestion size={16} />
    },
    { id: 'publicar', label: 'Publicar', shortLabel: 'Publicar', icon: <PenSquare size={16} /> },
    ...(effectiveIsAdmin
      ? [
          {
            id: 'admin' as ActiveTab,
            label: 'Admin',
            shortLabel: 'Admin',
            icon: <ShieldCheck size={16} />
          }
        ]
      : [])
  ];

  const embedYouTubeUrl = readingArticle ? extractYouTubeEmbedUrl(readingArticle.resourceUrl) : null;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      {isAdminUser && (
        <div className={`admin-preview-bar ${previewAsVisitor ? 'is-visitor' : ''}`}>
          <span>
            {previewAsVisitor ? (
              <>
                <Eye size={14} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: 6 }} />
                <strong>Vista previa de visitante</strong> — Así ve la página cualquier persona.
              </>
            ) : (
              <>
                <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: 6 }} />
                <strong>Modo Administrador activo</strong> ({user?.email})
              </>
            )}
          </span>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setPreviewAsVisitor((prev) => {
                  const next = !prev;
                  if (next && activeTab === 'admin') setActiveTab('guias');
                  return next;
                });
              }}
            >
              <Eye size={14} />
              {previewAsVisitor ? 'Volver a modo administrador' : 'Ver como visitante'}
            </button>
            {!previewAsVisitor && activeTab !== 'admin' && (
              <button
                type="button"
                className="btn btn-accent btn-sm"
                onClick={() => setActiveTab('admin')}
              >
                <ShieldCheck size={14} />
                Ir al panel Admin
              </button>
            )}
          </div>
        </div>
      )}
      <header className="site-header">
        <div className="header-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => setActiveTab('guias')}
          >
            <span className="brand-mark" aria-hidden="true">
              <Sprout size={20} />
            </span>
            <span>
              <span className="brand-title">CampoAbierto</span>
              <span className="brand-sub">Agronomía Técnica · De lo básico al dominio</span>
            </span>
          </button>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                type="button"
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          <div className="auth-controls">
            {user ? (
              <>
                <span className="user-chip">
                  <span className="user-avatar">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || 'Usuario'} />
                    ) : (
                      (user.displayName || user.email || 'A').charAt(0).toUpperCase()
                    )}
                  </span>
                  <span style={{ maxWidth: 110, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.displayName?.split(' ')[0] || 'Mi cuenta'}
                  </span>
                </span>
                <button
                  id="signout-btn"
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleSignOut}
                  aria-label="Cerrar sesión"
                >
                  <LogOut size={15} />
                </button>
              </>
            ) : (
              <button
                id="signin-btn"
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleManualSignIn}
                title="Iniciar sesión con Google"
                aria-label="Iniciar sesión con Google"
              >
                <LogIn size={15} />
                Iniciar sesión
              </button>
            )}
            <button
              id="header-streak-btn"
              type="button"
              className={`header-streak-pill ${streakStats.activeToday ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('guias');
                window.setTimeout(() => {
                  document.getElementById('daily-learning-hub')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                  });
                }, 60);
              }}
              title={
                streakStats.activeToday
                  ? `Racha activa: ${streakStats.currentStreak} ${streakStats.currentStreak === 1 ? 'día' : 'días'}`
                  : 'Ver tu racha y reto diario'
              }
              aria-label={`Racha diaria: ${streakStats.currentStreak} ${streakStats.currentStreak === 1 ? 'día' : 'días'}`}
            >
              <Flame size={14} aria-hidden="true" />
              <span>{streakStats.currentStreak}</span>
            </button>
            <button
              id="theme-toggle-btn"
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setDarkMode((prev) => !prev)}
              title={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo nocturno'}
              aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo nocturno'}
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="main-wrap">
        <React.Suspense fallback={<div className="empty-state">Cargando módulo…</div>}>
        {(authNotice || needsExternalAuth) && (
          <div className="alert-banner" role="alert">
            <span>{authNotice || 'Abre la página en una pestaña nueva para iniciar sesión.'}</span>
            {needsExternalAuth && (
              <a
                href={getStandaloneBrowserUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn-sm"
              >
                <ExternalLink size={14} />
                Open in Browser to Sign In
              </a>
            )}
          </div>
        )}

        {activeTab === 'guias' && (
          <>
            {siteConfig.announcementBanner && (
              <div className="alert-banner" style={{ marginBottom: '1rem', background: '#ecfdf5', borderColor: '#86efac', color: '#14532d' }}>
                <span>{siteConfig.announcementBanner}</span>
              </div>
            )}
            <section className="hero-section">
              <div className="hero-copy">
                <span className="hero-kicker">{siteConfig.heroKicker}</span>
                <h1>{siteConfig.heroTitle}</h1>
                <p className="hero-lead">{siteConfig.heroLead}</p>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn btn-accent"
                    onClick={() => setActiveTab('pensum')}
                  >
                    <GraduationCap size={16} />
                    Empezar por 1.º Semestre
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setActiveTab('herramientas')}
                  >
                    <Calculator size={16} />
                    Calculadoras de campo
                  </button>
                </div>
                <GlobalSearchBar
                  courses={courses}
                  articles={publicArticles}
                  onOpenCourse={(course) => {
                    setPendingCourseForPensum(course);
                    setActiveTab('pensum');
                  }}
                  onOpenArticle={openArticleReader}
                  onOpenTools={() => setActiveTab('herramientas')}
                />
              </div>
              <div className="hero-media">
                <img
                  src={siteConfig.heroImage || '/images/agro-guatemala-hero.jpg'}
                  alt="Cultivos en terrazas y cafetales en el altiplano de Guatemala al amanecer"
                  fetchPriority="high"
                  decoding="sync"
                />
              </div>
            </section>

            <DailyLearningHub
              progress={learningProgress}
              courses={courses}
              user={user}
              onResumeCourse={handleResumeCourse}
              onOpenPensum={() => setActiveTab('pensum')}
              onSolveDailyChallenge={handleSolveDailyChallenge}
              onChangeDailyGoal={handleChangeDailyGoal}
              onRequestSignIn={handleManualSignIn}
            />

            <section className="instagram-strip" aria-label="Conexión con Instagram">
              <div className="ig-info">
                <span className="ig-icon-box" aria-hidden="true">
                  <Instagram size={20} />
                </span>
                <div>
                  <strong>{siteConfig.instagramTitle}</strong>
                  <span>{siteConfig.instagramSubtitle}</span>
                </div>
              </div>
              <div className="ig-actions">
                <button
                  id="copy-ig-link-btn"
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleCopyLink()}
                >
                  <Share2 size={14} />
                  Copiar enlace para Instagram
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setActiveTab('consultas')}
                >
                  <MessageCircleQuestion size={14} />
                  Ir a los foros
                </button>
              </div>
            </section>

            <section aria-labelledby="guides-heading">
              <div className="section-head">
                <div>
                  <h2 id="guides-heading">Biblioteca de Aprendizaje Agronómico</h2>
                  <p className="section-desc">
                    Filtra por formato: guías técnicas, videos, documentos, presentaciones y
                    ejercicios con planteamiento de problemas.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setActiveTab('publicar')}
                >
                  <PenSquare size={15} />
                  Subir contenido educativo
                </button>
              </div>

              <div className="chip-row" style={{ marginBottom: '0.85rem' }}>
                <button
                  type="button"
                  className={`filter-chip ${guideType === 'todos' ? 'active' : ''}`}
                  onClick={() => setGuideType('todos')}
                >
                  Todos los formatos ({publicArticles.length})
                </button>
                {RESOURCE_TYPES.map((rt) => (
                  <button
                    key={rt.id}
                    type="button"
                    className={`filter-chip ${guideType === rt.id ? 'active' : ''}`}
                    onClick={() => setGuideType(rt.id)}
                  >
                    {rt.plural}
                  </button>
                ))}
              </div>

              <div className="filter-bar">
                <div className="search-box">
                  <Search size={16} />
                  <input
                    id="guides-search"
                    type="search"
                    value={guideSearch}
                    onChange={(e) => setGuideSearch(e.target.value)}
                    placeholder="Buscar guía, PDF, video o cultivo..."
                    aria-label="Buscar recursos de aprendizaje"
                  />
                </div>
                <select
                  id="guides-cycle-select"
                  className="field-select"
                  style={{ width: 'auto', minWidth: 175 }}
                  value={guideCycle}
                  onChange={(e) => setGuideCycle(Number(e.target.value))}
                  aria-label="Filtrar materiales por semestre"
                >
                  <option value={0}>Todos los semestres (1–10)</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>
                      {num}.º Semestre
                    </option>
                  ))}
                </select>
              </div>

              <div className="chip-row" style={{ marginBottom: '1.25rem' }}>
                {['Todas', ...AGRONOMY_AREAS].map((area) => (
                  <button
                    key={area}
                    type="button"
                    className={`filter-chip ${guideArea === area ? 'active' : ''}`}
                    onClick={() => setGuideArea(area)}
                  >
                    {area}
                  </button>
                ))}
              </div>

              {articlesLoading ? (
                <div className="empty-state">Cargando materiales educativos...</div>
              ) : filteredGuides.length === 0 ? (
                <div className="empty-state">
                  No encontramos materiales con ese filtro. Puedes publicar el primero desde la
                  pestaña &ldquo;Publicar&rdquo;.
                </div>
              ) : (
                <>
                  <div className="articles-grid">
                    {filteredGuides.slice(0, visibleCount).map((art) => {
                      const visual = getCourseVisual({
                        name: art.courseName || art.title,
                        area: art.area,
                        cycle: art.cycle
                      });
                      return (
                        <article key={art.id} className="article-card article-card-visual">
                          <div className="article-card-banner">
                            <img
                              src={visual.image}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              style={{ objectPosition: visual.position }}
                            />
                            <span
                              className="course-banner-overlay"
                              style={{ background: visual.overlay }}
                            />
                            <div className="course-banner-top" style={{ width: '100%' }}>
                              <ResourceTypeBadge type={art.resourceType} />
                              {art.cycle > 0 && (
                                <span className="course-motif-pill">{art.cycle}.º Semestre</span>
                              )}
                            </div>
                            <span
                              className="course-banner-area"
                              style={{ color: visual.accentColor }}
                            >
                              {art.courseName || art.area}
                            </span>
                          </div>
                          <div className="article-card-inner">
                            <h3>{art.title}</h3>
                            <p className="article-summary">{art.summary}</p>
                            <div className="card-footer">
                              <span>
                                {art.difficulty ? `${art.difficulty} · ` : ''}
                                {art.authorName}
                              </span>
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => openArticleReader(art)}
                              >
                                {art.resourceType === 'ejercicio'
                                  ? 'Resolver problema'
                                  : art.resourceType === 'video'
                                    ? 'Ver video'
                                    : art.resourceType === 'presentacion'
                                      ? 'Ver diapositivas'
                                      : art.resourceUrl?.toLowerCase().endsWith('.pdf')
                                        ? 'Ver PDF'
                                        : 'Abrir material'}
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                  {visibleCount < filteredGuides.length && (
                    <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setVisibleCount((n) => n + 12)}
                      >
                        Mostrar más materiales ({Math.min(visibleCount, filteredGuides.length)} de{' '}
                        {filteredGuides.length})
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>

            <section
              id="creator-credits-section"
              className="creator-credits-card"
              aria-labelledby="creator-credits-heading"
            >
              <div className="creator-credits-main">
                <span className="creator-credits-kicker">
                  <Sprout size={15} aria-hidden="true" />
                  Créditos y Autoría · Proyecto Educativo Abierto
                </span>
                <h2 id="creator-credits-heading" className="creator-credits-title">
                  Creado por Byron Eliú Colindres Jiménez
                </h2>
                <p className="creator-credits-role">
                  Fundador, Creador y Autor de CampoAbierto · Guatemala
                </p>
                <p className="creator-credits-desc">
                  CampoAbierto fue ideado y desarrollado por{' '}
                  <strong>Byron Eliú Colindres Jiménez</strong> para impulsar a jóvenes,
                  estudiantes y futuros profesionales en Guatemala a dominar las ciencias
                  agronómicas, el diseño territorial, la biotecnología vegetal y la gestión
                  productiva con herramientas interactivas abiertas.
                </p>
              </div>
              <div className="creator-credits-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setActiveTab('pensum')}
                >
                  <GraduationCap size={15} />
                  Explorar los 60 cursos
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setActiveTab('herramientas')}
                >
                  <Calculator size={15} />
                  Probar mapas y herramientas
                </button>
                <button
                  type="button"
                  className="btn btn-accent btn-sm"
                  onClick={() =>
                    handleCopyLink('Enlace de CampoAbierto copiado para compartir.')
                  }
                >
                  <Share2 size={15} />
                  Compartir aplicación
                </button>
              </div>
            </section>
          </>
        )}

        {activeTab === 'pensum' && (
          <PensumExplorer
            courses={courses}
            articles={publicArticles}
            questions={questions}
            loading={coursesLoading}
            passedCourseIds={passedCourseIds}
            courseOverrides={courseOverrides}
            isAdmin={effectiveIsAdmin}
            onAdminEditCourse={(course) => {
              setAdminTargetCourseId(course.id);
              setActiveTab('admin');
            }}
            onMarkCoursePassed={handleMarkCoursePassed}
            onStartResourceForCourse={(course, resType) => {
              setPrefillCourse(course);
              setPrefillResourceType(resType || 'guia');
              setActiveTab('publicar');
            }}
            onAskAboutCourse={(course) => {
              setQaPrefillArea(course.area);
              setQaPrefillCourse(course.name);
              setQaPrefillTopic(`Consulta sobre ${course.name}`);
              setActiveTab('consultas');
            }}
            onOpenArticle={openArticleReader}
            onOpenCourseForum={(cName, area) => {
              setQaPrefillArea(area);
              setQaPrefillCourse(cName);
              setQaPrefillTopic('');
              setActiveTab('consultas');
            }}
            onStudyCourse={(course) => {
              setStudyPrefillArea(course.area);
              setStudyPrefillCourse(course.name);
              setStudyPrefillArticle(null);
              setActiveTab('estudio');
            }}
            initialSelectedCourse={pendingCourseForPensum}
            initialModuleIdx={pendingModuleIdxForPensum}
            onClearInitialCourse={() => {
              setPendingCourseForPensum(null);
              setPendingModuleIdxForPensum(null);
            }}
            savedCheckAnswers={learningProgress.checkAnswers}
            courseModulePositions={learningProgress.courseModulePositions}
            visitedUnitsByCourse={learningProgress.visitedUnitsByCourse}
            lastPosition={learningProgress.lastPosition}
            onAnswerCheck={handleAnswerCheck}
            onPositionChange={handlePositionChange}
          />
        )}

        {activeTab === 'estudio' && (
          <StudyStudio
            user={user}
            courses={courses}
            articles={publicArticles}
            publicDecks={publicDecks}
            myDecks={myDecks}
            initialArea={studyPrefillArea}
            initialCourseName={studyPrefillCourse}
            initialArticle={studyPrefillArticle}
            onClearInitialContext={() => {
              setStudyPrefillArea(undefined);
              setStudyPrefillCourse(undefined);
              setStudyPrefillArticle(null);
            }}
            onSaveDeck={handleSaveStudyDeck}
            onDeleteDeck={handleDeleteStudyDeck}
            onOpenArticle={openArticleReader}
            onRecordStudyActivity={handleRecordStudyActivity}
          />
        )}

        {activeTab === 'herramientas' && (
          <FieldTools
            user={user}
            calculations={myCalculations}
            onSaveCalculation={handleSaveCalculation}
            onDeleteCalculation={handleDeleteCalculation}
          />
        )}

        {activeTab === 'consultas' && (
          <CommunityQA
            user={user}
            courses={courses}
            questions={questions}
            answers={answers}
            initialArea={qaPrefillArea}
            initialCourseName={qaPrefillCourse}
            initialTopicHint={qaPrefillTopic}
            onCreateQuestion={handleCreateQuestion}
            onDeleteQuestion={handleDeleteQuestion}
            onCreateAnswer={handleCreateAnswer}
            onDeleteAnswer={handleDeleteAnswer}
          />
        )}

        {activeTab === 'publicar' && (
          <PublishStudio
            user={user}
            courses={courses}
            myArticles={myArticles}
            prefillCourse={prefillCourse}
            prefillResourceType={prefillResourceType}
            onClearPrefill={() => {
              setPrefillCourse(null);
              setPrefillResourceType(null);
            }}
            onSaveArticle={handleSaveArticle}
            onDeleteArticle={handleDeleteArticle}
            onTogglePublish={handleTogglePublish}
          />
        )}

        {activeTab === 'admin' && effectiveIsAdmin && user && (
          <AdminStudio
            user={user}
            siteConfig={siteConfig}
            courses={courses}
            articles={publicArticles}
            questions={questions}
            answers={answers}
            courseOverrides={courseOverrides}
            initialCourseId={adminTargetCourseId}
            previewAsVisitor={previewAsVisitor}
            onTogglePreviewVisitor={() => {
              setPreviewAsVisitor(true);
              setActiveTab('guias');
            }}
            onSiteConfigSaved={(next) => setSiteConfig((prev) => ({ ...prev, ...next }))}
            onCourseUpdated={(updated) =>
              setCourses((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))
            }
            onCourseOverrideSaved={(override) =>
              setCourseOverrides((prev) => ({
                ...prev,
                [override.courseKey.toLowerCase()]: override
              }))
            }
            onCourseOverrideDeleted={(courseKey) =>
              setCourseOverrides((prev) => {
                const next = { ...prev };
                delete next[courseKey.toLowerCase()];
                return next;
              })
            }
            onArticleDeleted={(id) =>
              setPublicArticles((prev) => prev.filter((a) => a.id !== id))
            }
            onQuestionDeleted={(id) => {
              setQuestions((prev) => prev.filter((q) => q.id !== id));
              setAnswers((prev) => prev.filter((a) => a.questionId !== id));
            }}
            onAnswerDeleted={(id) => setAnswers((prev) => prev.filter((a) => a.id !== id))}
            showToast={showToast}
          />
        )}
        </React.Suspense>
      </main>

      <footer className="site-footer" aria-label="Créditos del sitio">
        <div className="site-footer-inner">
          <div className="site-footer-brand">
            <div className="site-footer-brand-title">
              <Sprout size={16} aria-hidden="true" />
              <strong>CampoAbierto</strong>
            </div>
            <p className="site-footer-mission">
              Plataforma interactiva de agronomía, ciencias y tecnología aplicada a Guatemala.
            </p>
            <p id="site-creator-credit" className="site-footer-credit">
              Creado y dirigido por <strong>Byron Eliú Colindres Jiménez</strong>
            </p>
          </div>
          <nav className="site-footer-nav" aria-label="Accesos rápidos del pie de página">
            <button
              type="button"
              className="site-footer-link"
              onClick={() => setActiveTab('guias')}
            >
              Inicio
            </button>
            <button
              type="button"
              className="site-footer-link"
              onClick={() => setActiveTab('pensum')}
            >
              Cursos
            </button>
            <button
              type="button"
              className="site-footer-link"
              onClick={() => setActiveTab('estudio')}
            >
              Práctica
            </button>
            <button
              type="button"
              className="site-footer-link"
              onClick={() => setActiveTab('herramientas')}
            >
              Herramientas
            </button>
            <button
              type="button"
              className="site-footer-link"
              onClick={() => setActiveTab('consultas')}
            >
              Foros
            </button>
          </nav>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Navegación móvil">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mobile-nav-btn ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            {item.icon}
            <span>{item.shortLabel}</span>
          </button>
        ))}
      </nav>

      {/* Full-Screen Resource / Slide Deck / Video / PDF / Exercise Reader */}
      {readingArticle && (() => {
        const resolvedHref = resolveMaterialHref(readingArticle.resourceUrl);
        const isPresentation = readingArticle.resourceType === 'presentacion';
        const isLocalPdf = Boolean(resolvedHref && resolvedHref.startsWith('/materials/') && resolvedHref.endsWith('.pdf'));
        const isPptx = Boolean(resolvedHref && resolvedHref.toLowerCase().endsWith('.pptx'));
        const isAnyPdf = Boolean(resolvedHref && resolvedHref.toLowerCase().endsWith('.pdf'));

        return (
          <div
            className="modal-backdrop modal-backdrop-fullscreen"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reader-title"
            onClick={() => setReadingArticle(null)}
          >
            <div
              className="modal-panel modal-panel-fullscreen"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="reader-fullscreen-topbar">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setReadingArticle(null)}
                >
                  <X size={15} />
                  Cerrar y volver
                </button>
                <div className="reader-topbar-meta">
                  <ResourceTypeBadge type={readingArticle.resourceType} />
                  {readingArticle.courseName && (
                    <span className="cycle-tag">{readingArticle.courseName}</span>
                  )}
                </div>
              </div>

              <div className="reader-fullscreen-body">
                <div className="card-meta-row" style={{ justifyContent: 'flex-start', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                  <span className="area-tag">{readingArticle.area}</span>
                  {readingArticle.cycle > 0 && (
                    <span className="cycle-tag">{readingArticle.cycle}.º Semestre</span>
                  )}
                  {readingArticle.difficulty && (
                    <span className="cycle-tag">· Nivel {readingArticle.difficulty}</span>
                  )}
                </div>

                <h2 id="reader-title" style={{ marginBottom: '0.45rem', fontSize: '1.65rem' }}>
                  {readingArticle.title}
                </h2>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginBottom: '1.15rem' }}>
                  Por <strong>{readingArticle.authorName}</strong> ·{' '}
                  {new Date(readingArticle.createdAt).toLocaleDateString('es-GT', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>

              {/* 1. Interactive 16:9 Visual Slide Deck + Real .pptx Download */}
              {isPresentation && (
                <React.Suspense fallback={<div className="empty-state">Cargando presentación…</div>}>
                  <SlideDeckViewer
                    article={readingArticle}
                    downloadHref={isPptx ? resolvedHref : null}
                  />
                </React.Suspense>
              )}

              {/* 2. Real Playable Embedded YouTube Player + Direct YouTube Button */}
              {embedYouTubeUrl && (
                <>
                  <div className="video-embed-wrap">
                    <iframe
                      src={embedYouTubeUrl}
                      title={readingArticle.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  {readingArticle.resourceUrl && (
                    <div className="external-resource-box" style={{ marginTop: '0.75rem' }}>
                      <span>¿Prefieres verlo en pantalla completa en YouTube?</span>
                      <a
                        href={readingArticle.resourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <ExternalLink size={14} />
                        Abrir en YouTube
                      </a>
                    </div>
                  )}
                </>
              )}

              {/* 3. External or Local PDF / Slides Link Bar */}
              {resolvedHref && !embedYouTubeUrl && !(isPresentation && isPptx) && (
                <div className="external-resource-box">
                  <span>
                    {isLocalPdf
                      ? 'Manual PDF ilustrado listo para leer o descargar:'
                      : isAnyPdf
                        ? 'Documento PDF oficial verificado listo para abrir o descargar:'
                        : 'Recurso externo verificado listo para abrir:'}
                  </span>
                  <a
                    href={resolvedHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={isLocalPdf ? true : undefined}
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={14} />
                    {isLocalPdf
                      ? 'Descargar PDF'
                      : isAnyPdf
                        ? 'Abrir PDF oficial'
                        : isPresentation
                          ? 'Abrir presentación externa'
                          : readingArticle.resourceType === 'video'
                            ? 'Abrir video'
                            : 'Abrir guía oficial'}
                  </a>
                </div>
              )}

              {/* 4. Inline Embedded PDF Viewer for Local Illustrated Manuals */}
              {isLocalPdf && resolvedHref && (
                <div className="pdf-viewer-shell">
                  <iframe
                    src={resolvedHref}
                    title={`PDF: ${readingArticle.title}`}
                    className="pdf-viewer-frame"
                  />
                </div>
              )}

              {/* 5. Scientific Visual Diagram + Text Body */}
              {!isPresentation && (
                <>
                  <AgronomyDiagram
                    diagramId={pickDiagramId(
                      readingArticle.courseName || readingArticle.title,
                      readingArticle.area
                    )}
                    compact
                  />
                  <div className="reader-body">{readingArticle.body}</div>
                </>
              )}

              {readingArticle.solutionSteps && (
                <div className="solution-drawer">
                  <button
                    type="button"
                    className="btn btn-accent btn-sm"
                    onClick={() => setShowSolution((prev) => !prev)}
                  >
                    <ClipboardCheck size={15} />
                    {showSolution ? 'Ocultar solución paso a paso' : 'Ver solución paso a paso'}
                    {showSolution ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                  {showSolution && (
                    <div className="solution-content">{readingArticle.solutionSteps}</div>
                  )}
                </div>
              )}

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                marginTop: '1.6rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-soft)'
              }}
            >
              {readingArticle.instagramUrl && (
                <a
                  href={readingArticle.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent btn-sm"
                >
                  <Instagram size={14} />
                  Ver en Instagram
                </a>
              )}
              <button
                type="button"
                className="btn btn-accent btn-sm"
                onClick={() => {
                  const art = readingArticle;
                  setReadingArticle(null);
                  setStudyPrefillArea(art.area);
                  setStudyPrefillCourse(art.courseName || '');
                  setStudyPrefillArticle(art);
                  setActiveTab('estudio');
                }}
              >
                <Brain size={14} />
                Hacer Prueba Corta
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleCopyLink('Enlace copiado para compartir en tus historias.')}
              >
                <Share2 size={14} />
                Compartir material
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const area = readingArticle.area;
                  const cName = readingArticle.courseName || '';
                  const title = readingArticle.title;
                  setReadingArticle(null);
                  setQaPrefillArea(area);
                  setQaPrefillCourse(cName);
                  setQaPrefillTopic(`Duda sobre: ${title}`);
                  setActiveTab('consultas');
                }}
              >
                <MessageCircleQuestion size={14} />
                Discutir en el foro
              </button>
              </div>
              </div>
            </div>
          </div>
        );
      })()}

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <Check size={16} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}

export default App;
