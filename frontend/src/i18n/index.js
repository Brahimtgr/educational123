// frontend/src/i18n/index.js
import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // General
      EducationalPortal: 'Educational Portal',
      Login: 'Login',
      Register: 'Register',
      Email: 'Email',
      Password: 'Password',
      Loading: 'Loading...',
      Back: 'Back',
      Submit: 'Submit',

      // Courses
      AvailableCourses: 'Available Courses',
      Grade: 'Grade',
      Language: 'Language',
      SelectACourse: 'Select a course to view details',

      // Quiz
      TakeTheQuiz: 'Take the Quiz',
      LoadingQuiz: 'Loading quiz...',
      QuizCompleted: 'Quiz completed!',
      Previous: 'Previous',
      Next: 'Next',
      PleaseAnswerAll: 'Please answer all questions',
      QuizResults: 'Quiz Results',
      Score: 'Score',

      // Discussion
      Discussions: 'Discussions',
      CreateNewDiscussion: 'Create new discussion',
      Title: 'Title',
      Content: 'Content',
      Subject: 'Subject',
      Post: 'Post',
      NoDiscussions: 'No discussions found',
      PostedBy: 'Posted by',
      Approved: 'Approved',
      Approve: 'Approve',
      Reject: 'Reject',

      // Admin
      AdminDashboard: 'Admin Dashboard',
      UserManagement: 'User Management',
      Name: 'Name',
      Role: 'Role',
      Status: 'Status',
      Active: 'Active',
      Inactive: 'Inactive',
      Delete: 'Delete',
      NoUsers: 'No users found',
    },
  },
  fr: {
    translation: {
      EducationalPortal: 'Portail éducatif',
      Login: 'Connexion',
      Register: "S'inscrire",
      Email: 'Email',
      Password: 'Mot de passe',
      Loading: 'Chargement...',
      Back: 'Retour',
      Submit: 'Soumettre',

      AvailableCourses: 'Cours disponibles',
      Grade: 'Classe',
      Language: 'Langue',
      SelectACourse: 'Sélectionnez un cours pour voir les détails',

      TakeTheQuiz: 'Passer le quiz',
      LoadingQuiz: 'Chargement du quiz...',
      QuizCompleted: 'Quiz terminé !',
      Previous: 'Précédent',
      Next: 'Suivant',
      PleaseAnswerAll: 'Veuillez répondre à toutes les questions',
      QuizResults: 'Résultats du quiz',
      Score: 'Note',

      Discussions: 'Discussions',
      CreateNewDiscussion: 'Créer une nouvelle discussion',
      Title: 'Titre',
      Content: 'Contenu',
      Subject: 'Sujet',
      Post: 'Publier',
      NoDiscussions: 'Aucune discussion trouvée',
      PostedBy: 'Publié par',
      Approved: 'Approuvé',
      Approve: 'Approuver',
      Reject: 'Rejeter',

      AdminDashboard: 'Tableau de bord',
      UserManagement: 'Gestion des utilisateurs',
      Name: 'Nom',
      Role: 'Rôle',
      Status: 'Statut',
      Active: 'Actif',
      Inactive: 'Inactif',
      Delete: 'Supprimer',
      NoUsers: 'Aucun utilisateur trouvé',
    },
  },
  ar: {
    translation: {
      EducationalPortal: 'المنصة التعليمية',
      Login: 'تسجيل الدخول',
      Register: 'التسجيل',
      Email: 'البريد الإلكتروني',
      Password: 'كلمة المرور',
      Loading: 'جارٍ التحميل...',
      Back: 'رجوع',
      Submit: 'إرسال',

      AvailableCourses: 'الدورات المتاحة',
      Grade: 'الصف',
      Language: 'اللغة',
      SelectACourse: 'اختر دورة لعرض التفاصيل',

      TakeTheQuiz: 'خض الاختبار',
      LoadingQuiz: 'جارٍ تحميل الاختبار...',
      QuizCompleted: 'تم إكمال الاختبار!',
      Previous: 'السابق',
      Next: 'التالي',
      PleaseAnswerAll: 'يرجى الإجابة على جميع الأسئلة',
      QuizResults: 'نتائج الاختبار',
      Score: 'النتيجة',

      Discussions: 'المناقشات',
      CreateNewDiscussion: 'إنشاء مناقشة جديدة',
      Title: 'العنوان',
      Content: 'المحتوى',
      Subject: 'الموضوع',
      Post: 'نشر',
      NoDiscussions: 'لا توجد مناقشات',
      PostedBy: 'نشره',
      Approved: 'معتمد',
      Approve: 'اعتماد',
      Reject: 'رفض',

      AdminDashboard: 'لوحة التحكم',
      UserManagement: 'إدارة المستخدمين',
      Name: 'الاسم',
      Role: 'الدور',
      Status: 'الحالة',
      Active: 'فعال',
      Inactive: 'غير فعال',
      Delete: 'حذف',
      NoUsers: 'لا يوجد مستخدمون',
    },
  },
};

i18next
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18next;