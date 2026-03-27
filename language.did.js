import { IDL } from '@icp-sdk/core/candid';

export const Language = IDL.Record({
  'totalLessons' : IDL.Nat,
  'code' : IDL.Text,
  'flag' : IDL.Text,
  'name' : IDL.Text,
  'description' : IDL.Text,
});
export const Lesson = IDL.Record({
  'title' : IDL.Text,
  'topic' : IDL.Text,
  'content' : IDL.Text,
  'languageCode' : IDL.Text,
  'orderIndex' : IDL.Nat,
});
export const QuizQuestion = IDL.Record({
  'id' : IDL.Nat,
  'question' : IDL.Text,
  'languageCode' : IDL.Text,
  'correctAnswerIndex' : IDL.Nat,
  'options' : IDL.Vec(IDL.Text),
});
export const VocabularyWord = IDL.Record({
  'id' : IDL.Nat,
  'exampleSentence' : IDL.Text,
  'word' : IDL.Text,
  'languageCode' : IDL.Text,
  'translation' : IDL.Text,
});
export const UserRole = IDL.Variant({
  'admin' : IDL.Null,
  'user' : IDL.Null,
  'guest' : IDL.Null,
});
export const LanguageProgress = IDL.Record({
  'currentLessonIndex' : IDL.Nat,
  'xpEarned' : IDL.Nat,
  'percentComplete' : IDL.Nat,
});
export const UserProfile = IDL.Record({
  'languageProgress' : IDL.Vec(IDL.Tuple(IDL.Text, LanguageProgress)),
  'lastActiveDay' : IDL.Int,
  'displayName' : IDL.Text,
  'knownWords' : IDL.Vec(IDL.Nat),
  'streakCount' : IDL.Nat,
});

export const idlService = IDL.Service({
  '_initializeAccessControlWithSecret' : IDL.Func([IDL.Text], [], []),
  'addLanguage' : IDL.Func([Language], [], []),
  'addLesson' : IDL.Func([IDL.Text, Lesson], [], []),
  'addQuizQuestion' : IDL.Func([QuizQuestion], [IDL.Nat], []),
  'addVocabularyWord' : IDL.Func([VocabularyWord], [IDL.Nat], []),
  'assignCallerUserRole' : IDL.Func([IDL.Principal, UserRole], [], []),
  'getAllLanguages' : IDL.Func([], [IDL.Vec(Language)], ['query']),
  'getCallerUserProfile' : IDL.Func([], [IDL.Opt(UserProfile)], ['query']),
  'getCallerUserRole' : IDL.Func([], [UserRole], ['query']),
  'getLanguage' : IDL.Func([IDL.Text], [Language], ['query']),
  'getLessons' : IDL.Func([IDL.Text], [IDL.Vec(Lesson)], ['query']),
  'getQuizQuestions' : IDL.Func([IDL.Text], [IDL.Vec(QuizQuestion)], ['query']),
  'getUserProfile' : IDL.Func(
      [IDL.Principal],
      [IDL.Opt(UserProfile)],
      ['query'],
    ),
  'getVocabulary' : IDL.Func([IDL.Text], [IDL.Vec(VocabularyWord)], ['query']),
  'isCallerAdmin' : IDL.Func([], [IDL.Bool], ['query']),
  'markWordAsKnown' : IDL.Func([IDL.Nat], [], []),
  'saveCallerUserProfile' : IDL.Func([UserProfile], [], []),
  'updateLanguageProgress' : IDL.Func([IDL.Text, LanguageProgress], [], []),
  'updateStreakCount' : IDL.Func([], [], []),
});

export const idlInitArgs = [];

export const idlFactory = ({ IDL }) => {
  const Language = IDL.Record({
    'totalLessons' : IDL.Nat,
    'code' : IDL.Text,
    'flag' : IDL.Text,
    'name' : IDL.Text,
    'description' : IDL.Text,
  });
  const Lesson = IDL.Record({
    'title' : IDL.Text,
    'topic' : IDL.Text,
    'content' : IDL.Text,
    'languageCode' : IDL.Text,
    'orderIndex' : IDL.Nat,
  });
  const QuizQuestion = IDL.Record({
    'id' : IDL.Nat,
    'question' : IDL.Text,
    'languageCode' : IDL.Text,
    'correctAnswerIndex' : IDL.Nat,
    'options' : IDL.Vec(IDL.Text),
  });
  const VocabularyWord = IDL.Record({
    'id' : IDL.Nat,
    'exampleSentence' : IDL.Text,
    'word' : IDL.Text,
    'languageCode' : IDL.Text,
    'translation' : IDL.Text,
  });
  const UserRole = IDL.Variant({
    'admin' : IDL.Null,
    'user' : IDL.Null,
    'guest' : IDL.Null,
  });
  const LanguageProgress = IDL.Record({
    'currentLessonIndex' : IDL.Nat,
    'xpEarned' : IDL.Nat,
    'percentComplete' : IDL.Nat,
  });
  const UserProfile = IDL.Record({
    'languageProgress' : IDL.Vec(IDL.Tuple(IDL.Text, LanguageProgress)),
    'lastActiveDay' : IDL.Int,
    'displayName' : IDL.Text,
    'knownWords' : IDL.Vec(IDL.Nat),
    'streakCount' : IDL.Nat,
  });
  
  return IDL.Service({
    '_initializeAccessControlWithSecret' : IDL.Func([IDL.Text], [], []),
    'addLanguage' : IDL.Func([Language], [], []),
    'addLesson' : IDL.Func([IDL.Text, Lesson], [], []),
    'addQuizQuestion' : IDL.Func([QuizQuestion], [IDL.Nat], []),
    'addVocabularyWord' : IDL.Func([VocabularyWord], [IDL.Nat], []),
    'assignCallerUserRole' : IDL.Func([IDL.Principal, UserRole], [], []),
    'getAllLanguages' : IDL.Func([], [IDL.Vec(Language)], ['query']),
    'getCallerUserProfile' : IDL.Func([], [IDL.Opt(UserProfile)], ['query']),
    'getCallerUserRole' : IDL.Func([], [UserRole], ['query']),
    'getLanguage' : IDL.Func([IDL.Text], [Language], ['query']),
    'getLessons' : IDL.Func([IDL.Text], [IDL.Vec(Lesson)], ['query']),
    'getQuizQuestions' : IDL.Func(
        [IDL.Text],
        [IDL.Vec(QuizQuestion)],
        ['query'],
      ),
    'getUserProfile' : IDL.Func(
        [IDL.Principal],
        [IDL.Opt(UserProfile)],
        ['query'],
      ),
    'getVocabulary' : IDL.Func(
        [IDL.Text],
        [IDL.Vec(VocabularyWord)],
        ['query'],
      ),
    'isCallerAdmin' : IDL.Func([], [IDL.Bool], ['query']),
    'markWordAsKnown' : IDL.Func([IDL.Nat], [], []),
    'saveCallerUserProfile' : IDL.Func([UserProfile], [], []),
    'updateLanguageProgress' : IDL.Func([IDL.Text, LanguageProgress], [], []),
    'updateStreakCount' : IDL.Func([], [], []),
  });
};

export const init = ({ IDL }) => { return []; };