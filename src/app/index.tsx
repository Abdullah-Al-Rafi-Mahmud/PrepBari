import { useEffect, useRef, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

// ১. বিসিএস প্রাক-নির্বাচনী এক্সাম প্রশ্নাবলি
const QUIZ_QUESTIONS = [
  {
    id: "q1",
    question:
      "১. বাংলা সাহিত্যের প্রাচীনতম নিদর্শন ‘চর্যাপদ’ কত সালে আবিষ্কৃত হয়?",
    options: ["১৯০১ সালে", "১৯০৫ সালে", "১৯০৭ সালে", "১৯২১ সালে"],
    correctOptionIndex: 2,
    explanation:
      "মহামহোপাধ্যায় হরপ্রসাদ শাস্ত্রী ১৯০৭ সালে নেপালের রাজদরবারের রয়েল লাইব্রেরি (রাজকীয় গ্রন্থাগার) থেকে চর্যাপদ আবিষ্কার করেন। পরবর্তীতে ১৯১৬ সালে এটি বঙ্গীয় সাহিত্য পরিষদ থেকে প্রকাশিত হয়।",
  },
  {
    id: "q2",
    question: "২. বাংলাদেশের প্রথম অস্থায়ী সরকার (মুজিবনগর সরকার) কবে গঠিত হয়?",
    options: [
      "৭ই এপ্রিল ১৯৭১",
      "১০ই এপ্রিল ১৯৭১",
      "১৭ই এপ্রিল ১৯৭১",
      "১৬ই ডিসেম্বর ১৯৭১",
    ],
    correctOptionIndex: 1,
    explanation:
      "১৯ ১৯৭১ সালের ১০ই এপ্রিল মেহেরপুরের বৈদ্যনাথতলায় (বর্তমান মুজিবনগর) বাংলাদেশের অস্থায়ী সরকার গঠিত হয় ও স্বাধীনতার ঘোষণাপত্র জারি করা হয়। ১৭ই এপ্রিল ১৯৭১ তারিখে এই সরকার আনুষ্ঠানিকভাবে শপথ গ্রহণ করে।",
  },
  {
    id: "q3",
    question:
      "৩. আন্তর্জাতিক লোহিত ক্রস (Red Cross) এর সদর দপ্তর কোথায় অবস্থিত?",
    options: [
      "জেনেভা, সুইজারল্যান্ড",
      "প্যারিস, ফ্রান্স",
      "লন্ডন, যুক্তরাজ্য",
      "নিউইয়র্ক, যুক্তরাষ্ট্র",
    ],
    correctOptionIndex: 0,
    explanation:
      "রেল ক্রসের আন্তর্জাতিক কমিটির (ICRC) সদর দপ্তর সুইজারল্যান্ডের জেনেভাতে অবস্থিত। ১৮৬৩ সালে সমাজসেবক জিন হেনরি ডুনান্ট এটি প্রতিষ্ঠা করেন।",
  },
  {
    id: "q4",
    question: "৪. ১ থেকে ১০০ পর্যন্ত সংখ্যার মধ্যে মোট মৌলিক সংখ্যা কয়টি?",
    options: ["১৫টি", "২২টি", "২৫টি", "৩০টি"],
    correctOptionIndex: 2,
    explanation:
      "১ থেকে ১০০ পর্যন্ত মোট ২৫টি মৌলিক সংখ্যা রয়েছে। সংখ্যাগুলো সহজেই মনে রাখার একটি জনপ্রিয় কোড হলো: ৪৪৪২২৩২২৩২ (১-১০ এ ৪টি, ১১-২০ এ ৪টি, ২১-৩০ এ ২টি, ৩১-৪০ এ ২টি, ৪১-৫০ এ ৩টি, ৫১-৬০ এ ২টি, ৬১-৭০ এ ২টি, ৭১-৮০ এ ৩টি, ৮১-৯০ এ ২টি এবং ৯১-১০০ এ ১টি)।",
  },
  {
    id: "q5",
    question: "৫. ইউনিকোড (Unicode) মূলত কত বিটের কোড?",
    options: ["৮ বিট", "১৬ বিট", "৩২ বিট", "৬৪ বিট"],
    correctOptionIndex: 1,
    explanation:
      "ইউনিকোড মূলত একটি ১৬-বিটের কোড পদ্ধতি। এটি বিশ্বের সমস্ত জীবন্ত ভাষার লিখিত বর্ণ বা চিহ্নকে কম্পিউটার বা ডিজিটাল মাধ্যমে ব্যবহারের জন্য তৈরি হয়েছে। ১৬ বিটের ইউনিকোড দ্বারা ৬৫,৫৩৬টি ক্যারেক্টার প্রকাশ করা যায়।",
  },
];

const TOTAL_TIME_SECONDS = 180; // ৩ মিনিট মোট সময়

export default function App() {
  // --- গ্লোবাল অথেন্টিকেশন স্টেটস ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("ইউজার১২৩");
  const [userInstitution, setUserInstitution] = useState("ঢাকা বিশ্ববিদ্যালয়");
  const [loginEmailOrPhone, setLoginEmailOrPhone] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  // --- স্ক্রিন নেভিগেশন স্টেট ---
  // সমর্থিত স্ক্রিন সমূহ: 'login' | 'home' | 'today_info' | 'quiz' | 'results' | 'leaderboard' | 'live_tracker' | 'history'
  const [mobileScreen, setMobileScreen] = useState("login");

  // --- কুইজ এবং টাইমার স্টেটস ---
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME_SECONDS);
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  const [userAnswersHistory, setUserAnswersHistory] = useState([]);
  const [leaderboardAdded, setLeaderboardAdded] = useState(false);

  // --- সার্চ এবং ডায়নামিক লিডারবোর্ড স্টেটস ---
  const [searchQuery, setSearchQuery] = useState("");

  // ডেমো লিডারবোর্ড ডেটা
  const [liveLeaderboard, setLiveLeaderboard] = useState([
    {
      rank: "১ম",
      name: "আতিফ আসলাম",
      score: 5.0,
      correct: 5,
      incorrect: 0,
      time: "০১:২০",
      institution: "বুয়েট",
      accuracy: "১০০%",
    },
    {
      rank: "২য়",
      name: "ফারিহা হোসেন",
      score: 4.75,
      correct: 5,
      incorrect: 1,
      time: "০১:৫২",
      institution: "ঢাকা বিশ্ববিদ্যালয়",
      accuracy: "৮৩%",
    },
    {
      rank: "৩য়",
      name: "সাদমান সাদিক",
      score: 3.75,
      correct: 4,
      incorrect: 1,
      time: "০২:১০",
      institution: "মেডিকেল কলেজ",
      accuracy: "৮০%",
    },
    {
      rank: "৪র্থ",
      name: "তাসনিম জেরিন",
      score: 3.5,
      correct: 4,
      incorrect: 1,
      time: "০২:১৫",
      institution: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয়",
      accuracy: "৮০%",
    },
    {
      rank: "৫ম",
      name: "আকিব জাবেদ",
      score: 2.5,
      correct: 3,
      incorrect: 2,
      time: "০২:১৮",
      institution: "রাজশাহী বিশ্ববিদ্যালয়",
      accuracy: "৬০%",
    },
  ]);

  // ডেমো পরীক্ষার ইতিহাস
  const [pastTestHistory, setPastTestHistory] = useState([
    {
      id: "h1",
      title: "৫০তম বিসিএস মেগা মডেল টেস্ট",
      score: 3.5,
      correct: 4,
      incorrect: 1,
      date: "গতকাল",
      time: "০২:১৫",
    },
    {
      id: "h2",
      title: "প্রিলি প্রস্তুতি দৈনিক উপাত্ত টেস্ট",
      score: 2.25,
      correct: 3,
      incorrect: 2,
      date: "০৫ জুন, ২০২৬",
      time: "০১:৪৫",
    },
  ]);

  const timerRef = useRef(null);

  // --- কাউন্টডাউন টাইমার ইফেক্ট ---
  useEffect(() => {
    if (mobileScreen === "quiz" && !isQuizComplete) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsQuizComplete(true);
            setMobileScreen("results");
            handleCompleteExamWithTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [mobileScreen, isQuizComplete]);

  // সময় ফরম্যাটার (MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleCompleteExamWithTimeout = () => {
    // টাইমআউট হলে ০ স্কোর দিয়ে সেভ হবে
    setPastTestHistory((prev) => [
      {
        id: `h_dyn_${Date.now()}`,
        title: "৫০তম বিসিএস মেগা মডেল টেস্ট",
        score: 0,
        correct: 0,
        incorrect: QUIZ_QUESTIONS.length,
        date: "আজকে",
        time: "০৩:০০",
      },
      ...prev,
    ]);
  };

  // --- কুইজ শুরুর লজিক ---
  const startQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setIsAnswered(false);
    setScore(0);
    setUserAnswersHistory([]);
    setTimeLeft(TOTAL_TIME_SECONDS);
    setIsQuizComplete(false);
    setLeaderboardAdded(false);
    setMobileScreen("quiz");
  };

  // --- কুইজ অপশন নির্বাচন ---
  const handleSelectOption = (optionIndex) => {
    if (isAnswered) return;
    setSelectedOptionIndex(optionIndex);
    setIsAnswered(true);

    const correctIdx = QUIZ_QUESTIONS[currentQuestionIndex].correctOptionIndex;
    const isCorrect = optionIndex === correctIdx;

    if (isCorrect) {
      setScore((s) => s + 1);
    }

    setUserAnswersHistory((prev) => [
      ...prev,
      {
        questionIndex: currentQuestionIndex,
        selectedOptionIndex: optionIndex,
        isCorrect,
      },
    ]);
  };

  // --- পরবর্তী প্রশ্নে যাওয়া ---
  const handleNext = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOptionIndex(null);
      setIsAnswered(false);
    } else {
      // কুইজ সমাপ্তি
      setIsQuizComplete(true);
      setMobileScreen("results");

      // স্কোর হিসাব ও পরীক্ষার ইতিহাসে যুক্ত করা
      const finalScore = Math.max(
        0,
        score - (QUIZ_QUESTIONS.length - score) * 0.25,
      );
      const spentTime = TOTAL_TIME_SECONDS - timeLeft;

      setPastTestHistory((prev) => [
        {
          id: `h_dyn_${Date.now()}`,
          title: "৫০তম বিসিএস মেগা মডেল টেস্ট",
          score: finalScore,
          correct: score,
          incorrect: QUIZ_QUESTIONS.length - score,
          date: "আজকে",
          time: formatTime(spentTime),
        },
        ...prev,
      ]);
    }
  };

  // --- মেধা তালিকায় নাম অন্তর্ভুক্তকরণ ---
  const handleAddToLeaderboard = () => {
    if (!userName.trim()) {
      Alert.alert("ত্রুটি", "দয়া করে আপনার নাম প্রদান করুন!");
      return;
    }

    const finalScore = Math.max(
      0,
      score - (QUIZ_QUESTIONS.length - score) * 0.25,
    );
    const spentTimeStr = formatTime(TOTAL_TIME_SECONDS - timeLeft);

    const newCandidate = {
      rank: "হিসাব হচ্ছে...",
      name: userName.trim(),
      score: finalScore,
      correct: score,
      incorrect: QUIZ_QUESTIONS.length - score,
      time: spentTimeStr,
      institution: userInstitution.trim() || "স্বনামধন্য প্রতিষ্ঠান",
      accuracy: `${Math.round((score / QUIZ_QUESTIONS.length) * 100)}%`,
    };

    const sortedList = [...liveLeaderboard, newCandidate].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.time.localeCompare(b.time);
    });

    const ranksBangla = [
      "১ম",
      "২য়",
      "৩য়",
      "৪র্থ",
      "৫ম",
      "৬ষ্ঠ",
      "৭ম",
      "৮ম",
      "৯ম",
      "১০ম",
      "১১তম",
    ];
    const withUpdatedRanks = sortedList.map((item, idx) => ({
      ...item,
      rank: ranksBangla[idx] || `${idx + 1}তম`,
    }));

    setLiveLeaderboard(withUpdatedRanks);
    setLeaderboardAdded(true);
    setMobileScreen("leaderboard");
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* --- স্ক্রিন রেন্ডারিং লজিক --- */}
      <View style={styles.screenContainer}>
        {mobileScreen === "login" ? (
          /* ================= LOGIN SCREEN ================= */
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.flexOne}
          >
            <ScrollView contentContainerStyle={styles.loginScroll}>
              <View style={styles.loginLogoContainer}>
                <View style={styles.brandBadge}>
                  <Text style={styles.brandBadgeText}>Pb</Text>
                </View>
                <Text style={styles.brandTitle}>প্রেপবাড়ি</Text>
                <Text style={styles.brandSub}>PrepBari Exam Tracker</Text>
                <Text style={styles.brandDesc}>
                  বাংলাদেশের সবচেয়ে সমৃদ্ধ ও আধুনিক বিসিএস পকেট এক্সাম হল।
                  প্রস্তুতি হোক যেকোনো সময়, যেকোনো স্থানে!
                </Text>
              </View>

              <View style={styles.loginForm}>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>ইমেইল বা মোবাইল নম্বর:</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="উদা: 01712345678 বা exam@gmail.com"
                    placeholderTextColor="#9CA3AF"
                    value={loginEmailOrPhone}
                    onChangeText={setLoginEmailOrPhone}
                    autoCapitalize="none"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>পাসওয়ার্ড:</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="••••••••"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry
                    value={loginPassword}
                    onChangeText={setLoginPassword}
                  />
                </View>

                <View style={styles.rememberRow}>
                  <TouchableOpacity
                    style={styles.checkboxContainer}
                    onPress={() => setRememberMe(!rememberMe)}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        rememberMe && styles.checkboxChecked,
                      ]}
                    >
                      {rememberMe && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                    <Text style={styles.checkboxLabel}>মনে রাখুন</Text>
                  </TouchableOpacity>
                  <Text style={styles.forgotText}>পাসওয়ার্ড পুনরুদ্ধার</Text>
                </View>

                <TouchableOpacity
                  style={styles.loginBtn}
                  onPress={() => {
                    if (!loginEmailOrPhone.trim()) {
                      Alert.alert(
                        "ইনপুট প্রয়োজন",
                        "দয়া করে আপনার মোবাইল বা ইমেইল টাইপ করুন!",
                      );
                      return;
                    }
                    const extractedName = loginEmailOrPhone.split("@")[0];
                    setUserName(extractedName || "ইউজার১২৩");
                    setIsLoggedIn(true);
                    setMobileScreen("home");
                  }}
                >
                  <Text style={styles.loginBtnText}>লগইন করুন</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.orDividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.orText}>অথবা</Text>
                <View style={styles.dividerLine} />
              </View>

              <TouchableOpacity
                style={styles.guestBtn}
                onPress={() => {
                  setUserName("অতিথি পরীক্ষার্থী");
                  setUserInstitution("ঢাকা বিশ্ববিদ্যালয়");
                  setIsLoggedIn(true);
                  setMobileScreen("home");
                }}
              >
                <Text style={styles.guestBtnText}>
                  অতিথি হিসেবে প্রবেশ করুন
                </Text>
              </TouchableOpacity>
              <Text style={styles.guestDesc}>
                কোনো পাসওয়ার্ড ছাড়াই ইনস্ট্যান্ট ট্রায়াল দিতে "অতিথি প্রবেশ"
                বেছে নিন।
              </Text>
            </ScrollView>
          </KeyboardAvoidingView>
        ) : mobileScreen === "home" ? (
          /* ================= HOME SCREEN ================= */
          <ScrollView contentContainerStyle={styles.scrollPadding}>
            {/* প্রোফাইল এবং নোটিফিকেশন বার */}
            <View style={styles.profileHeader}>
              <View style={styles.profileMeta}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {userName.slice(0, 2).toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text style={styles.welcomeSalute}>শুভ দিন 👋</Text>
                  <Text style={styles.welcomeName} numberOfLines={1}>
                    {userName}
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.logoutBtn}
                onPress={() => {
                  setIsLoggedIn(false);
                  setMobileScreen("login");
                }}
              >
                <Text style={styles.logoutBtnText}>লগআউট 🚪</Text>
              </TouchableOpacity>
            </View>

            {/* লাইভ মেগা এক্সাম ব্যানার */}
            <View style={styles.liveTestBanner}>
              <View style={styles.liveIndicatorContainer}>
                <View style={styles.livePulseDot} />
                <Text style={styles.liveBadge}>লাইভ</Text>
              </View>
              <Text style={styles.liveBannerTitle}>
                ৫০তম বিসিএস মেগা মডেল টেস্ট
              </Text>
              <Text style={styles.liveBannerSub}>
                ৫০টি BCS সাধারণ জ্ঞান ও বিজ্ঞান প্রশ্নালির সমাধান
              </Text>

              <TouchableOpacity
                style={styles.liveBannerBtn}
                onPress={() => setMobileScreen("today_info")}
              >
                <Text style={styles.liveBannerBtnText}>
                  পরীক্ষায় অংশ নিন 📝
                </Text>
              </TouchableOpacity>
            </View>

            {/* কুইক ড্যাশবোর্ড স্ট্যাটস */}
            <View style={styles.quickStatsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>মেরিট র‍্যাংক</Text>
                <Text style={[styles.statValue, { color: "#4F46E5" }]}>
                  #৪র্থ
                </Text>
              </View>
              <View style={[styles.statBox, styles.statBorderLeft]}>
                <Text style={styles.statLabel}>মোট পরীক্ষা</Text>
                <Text style={styles.statValue}>{pastTestHistory.length}টি</Text>
              </View>
              <View style={[styles.statBox, styles.statBorderLeft]}>
                <Text style={styles.statLabel}>গড় স্কোর</Text>
                <Text style={[styles.statValue, { color: "#10B981" }]}>
                  ৩.৫০
                </Text>
              </View>
            </View>

            {/* ফিচার গ্রিড */}
            <Text style={styles.sectionHeading}>অ্যাপের ফিচারসমূহ:</Text>
            <View style={styles.featureGrid}>
              <TouchableOpacity
                style={styles.featureCard}
                onPress={() => setMobileScreen("today_info")}
              >
                <Text style={styles.featureEmoji}>📝</Text>
                <Text style={styles.featureTitle}>আজকের এক্সাম</Text>
                <Text style={styles.featureSub}>বিসিএস মডেল টেস্ট</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.featureCard}
                onPress={() => setMobileScreen("leaderboard")}
              >
                <Text style={styles.featureEmoji}>🏆</Text>
                <Text style={styles.featureTitle}>লিডারবোর্ড</Text>
                <Text style={styles.featureSub}>সারাদেশের মেধাতালিকা</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.featureCard}
                onPress={() => setMobileScreen("live_tracker")}
              >
                <Text style={styles.featureEmoji}>⚡</Text>
                <Text style={styles.featureTitle}>লাইভ ট্র্যাকার</Text>
                <Text style={styles.featureSub}>চলতি উত্তর লক ট্র্যাকিং</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.featureCard}
                onPress={() => setMobileScreen("history")}
              >
                <Text style={styles.featureEmoji}>📜</Text>
                <Text style={styles.featureTitle}>পরীক্ষার ইতিহাস</Text>
                <Text style={styles.featureSub}>
                  পূর্ববর্তী ফলাফলের আর্কাইভ
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.quoteCard}>
              <Text style={styles.quoteText}>
                💡 সফলতার জন্য দরকার নিয়মতান্ত্রিক প্র্যাকটিস। প্রতিদিন মক
                পরীক্ষা দিন এবং সারাদেশে নিজের অবস্থানটি দেখে নিন।
              </Text>
            </View>
          </ScrollView>
        ) : mobileScreen === "today_info" ? (
          /* ================= TODAY INFO / SYLLABUS SCREEN ================= */
          <ScrollView contentContainerStyle={styles.scrollPadding}>
            <View style={styles.backHeader}>
              <TouchableOpacity onPress={() => setMobileScreen("home")}>
                <Text style={styles.backBtnText}>← হোম</Text>
              </TouchableOpacity>
              <Text style={styles.headerTitleText}>আজকের এক্সাম বিশদ</Text>
              <View style={{ width: 40 }} />
            </View>

            <View style={styles.examDetailCard}>
              <Text style={styles.syllabusBadge}>সক্রিয় মডেল টেস্ট</Text>
              <Text style={styles.examDetailTitle}>
                ৫০তম বিসিএস মেগা প্রাক-নির্বাচনী এক্সাম - বাংলা, সাধারণ জ্ঞান ও
                আইসিটি
              </Text>
              <Text style={styles.examDetailDesc}>
                চর্যাপদ, মুজিবনগর শপথ, আন্তর্জাতিক রেড ক্রস, মৌলিক সংখ্যা ও
                ইউনিকোড গণনা সিলেবাস ভিত্তিক প্রশ্নপত্র।
              </Text>
            </View>

            <View style={styles.specsGrid}>
              <View style={styles.specBox}>
                <Text style={styles.specLabel}>মোট প্রশ্নপত্র</Text>
                <Text style={styles.specVal}>০৫টি লাইভ MCQ</Text>
                <Text style={styles.specSub}>১০০% রিয়াল ট্রায়াল</Text>
              </View>
              <View style={styles.specBox}>
                <Text style={styles.specLabel}>নেগেটিভ কাট</Text>
                <Text style={[styles.specVal, { color: "#EF4444" }]}>
                  -০.২৫
                </Text>
                <Text style={styles.specSub}>প্রতি ভুলের জন্য</Text>
              </View>
              <View style={styles.specBox}>
                <Text style={styles.specLabel}>পরীক্ষার সময়</Text>
                <Text style={[styles.specVal, { color: "#4F46E5" }]}>
                  ০৩:০০ মিনিট
                </Text>
                <Text style={styles.specSub}>মোট ১৮০ সেকেন্ড</Text>
              </View>
              <View style={styles.specBox}>
                <Text style={styles.specLabel}>পূর্ণমান কভারেজ</Text>
                <Text style={styles.specVal}>৫.০০ নম্বর</Text>
                <Text style={styles.specSub}>প্রশ্নের মান ১ করে</Text>
              </View>
            </View>

            <View style={styles.syllabusOutline}>
              <Text style={styles.outlineTitle}>📁 অধ্যায়সমূহ:</Text>
              <Text style={styles.outlineItem}>
                • চর্যাপদ নেপালের রাজ লাইব্রেরির উপাত্ত ও প্রাচীনযুগ
              </Text>
              <Text style={styles.outlineItem}>
                • মুজিবনগর সরকারের গঠন ও শপথ অনুষ্ঠানের তারিখ
              </Text>
              <Text style={styles.outlineItem}>
                • আন্তর্জাতিক রেড ক্রসের সদর দপ্তর বিবরণ
              </Text>
              <Text style={styles.outlineItem}>
                • মৌলিক সংখ্যা ও ইউনিকোড ট্রান্সফর্ম সিস্টেম
              </Text>
            </View>

            <View style={styles.rulesCard}>
              <Text style={styles.outlineTitle}>⚠️ জরুরি নিয়মাবলি:</Text>
              <Text style={styles.outlineItem}>
                ১. কুইজ শুরু হলে ঘড়ি সচল হবে। ব্যাকগ্রাউন্ডে গেলেও সময় কমতে
                থাকবে।
              </Text>
              <Text style={styles.outlineItem}>
                ২. একবার উত্তর লক করা হয়ে গেলে তা পরিবর্তনযোগ্য নয়।
              </Text>
              <Text style={styles.outlineItem}>
                ৩. নেতিবাচক নম্বর -০.২৫ প্রতি ভুলের জন্য কাটা যাবে।
              </Text>
            </View>

            <TouchableOpacity style={styles.startExamBtn} onPress={startQuiz}>
              <Text style={styles.startExamBtnText}>
                কুইজ পরীক্ষা শুরু করুন 🚀
              </Text>
            </TouchableOpacity>
          </ScrollView>
        ) : mobileScreen === "quiz" ? (
          /* ================= ACTIVE QUIZ ROOM SCREEN ================= */
          <View style={styles.flexOne}>
            <View style={styles.quizHeaderBar}>
              <View style={styles.progressSection}>
                <Text style={styles.progressFractionLabel}>
                  প্রশ্ন{" "}
                  <Text style={styles.boldText}>
                    {currentQuestionIndex + 1}
                  </Text>{" "}
                  / {QUIZ_QUESTIONS.length}
                </Text>
                <View style={styles.progressBarBg}>
                  <View
                    style={[
                      styles.progressBarFill,
                      {
                        width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                      },
                    ]}
                  />
                </View>
              </View>

              <View style={styles.timerBadge}>
                <Text style={styles.timerEmoji}>⏰</Text>
                <Text
                  style={[
                    styles.timerValueText,
                    timeLeft <= 30 && { color: "#EF4444" },
                  ]}
                >
                  {formatTime(timeLeft)}
                </Text>
              </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollPadding}>
              <View style={styles.questionCard}>
                <Text style={styles.questionCardText}>
                  {QUIZ_QUESTIONS[currentQuestionIndex].question}
                </Text>
              </View>

              <View style={styles.optionsList}>
                {QUIZ_QUESTIONS[currentQuestionIndex].options.map(
                  (option, idx) => {
                    const isSelected = selectedOptionIndex === idx;
                    const isCorrectTarget =
                      idx ===
                      QUIZ_QUESTIONS[currentQuestionIndex].correctOptionIndex;

                    let optContainerStyle = styles.optionItem;
                    let bulletCircleStyle = styles.optionBullet;
                    let optTextStyle = styles.optionText;

                    if (isAnswered) {
                      if (isCorrectTarget) {
                        optContainerStyle = [
                          styles.optionItem,
                          styles.correctOptionItem,
                        ];
                        bulletCircleStyle = [
                          styles.optionBullet,
                          styles.correctBullet,
                        ];
                        optTextStyle = [
                          styles.optionText,
                          styles.correctOptionText,
                        ];
                      } else if (isSelected) {
                        optContainerStyle = [
                          styles.optionItem,
                          styles.incorrectOptionItem,
                        ];
                        bulletCircleStyle = [
                          styles.optionBullet,
                          styles.incorrectBullet,
                        ];
                        optTextStyle = [
                          styles.optionText,
                          styles.incorrectOptionText,
                        ];
                      } else {
                        optContainerStyle = [
                          styles.optionItem,
                          styles.disabledOptionItem,
                        ];
                        optTextStyle = [
                          styles.optionText,
                          styles.disabledOptionText,
                        ];
                      }
                    } else if (isSelected) {
                      optContainerStyle = [
                        styles.optionItem,
                        styles.selectedOptionItem,
                      ];
                    }

                    const bulletLetters = ["ক", "খ", "গ", "ঘ"];

                    return (
                      <TouchableOpacity
                        key={idx}
                        disabled={isAnswered}
                        onPress={() => handleSelectOption(idx)}
                        style={optContainerStyle}
                      >
                        <View style={bulletCircleStyle}>
                          {isAnswered && (isCorrectTarget || isSelected) ? (
                            <Text style={styles.symbolIndicatorText}>
                              {isCorrectTarget ? "✓" : "✗"}
                            </Text>
                          ) : (
                            <Text style={styles.bulletLetterText}>
                              {bulletLetters[idx]}
                            </Text>
                          )}
                        </View>
                        <Text style={optTextStyle}>{option}</Text>
                      </TouchableOpacity>
                    );
                  },
                )}
              </View>

              {isAnswered && (
                <View style={styles.explanationCard}>
                  <View style={styles.explanationHeader}>
                    <Text style={{ fontSize: 16 }}>💡</Text>
                    <Text style={styles.explanationTitle}>
                      সঠিক উত্তর ব্যাখ্যা
                    </Text>
                  </View>
                  <Text style={styles.explanationTextContent}>
                    {QUIZ_QUESTIONS[currentQuestionIndex].explanation}
                  </Text>
                </View>
              )}
            </ScrollView>

            <View style={styles.quizFooter}>
              <TouchableOpacity
                disabled={!isAnswered}
                style={[styles.nextBtn, !isAnswered && styles.nextBtnDisabled]}
                onPress={handleNext}
              >
                <Text
                  style={[
                    styles.nextBtnText,
                    !isAnswered && styles.nextBtnTextDisabled,
                  ]}
                >
                  {currentQuestionIndex === QUIZ_QUESTIONS.length - 1
                    ? "ফলাফল দেখুন"
                    : "পরবর্তী প্রশ্ন →"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : mobileScreen === "results" ? (
          /* ================= RESULTS / SCOREBOARD SCREEN ================= */
          <ScrollView contentContainerStyle={styles.scrollPadding}>
            <View style={styles.resultsHeader}>
              <View style={styles.awardCircle}>
                <Text style={{ fontSize: 32 }}>🏆</Text>
              </View>
              <Text style={styles.resultsMainTitle}>পরীক্ষার ফলাফল</Text>
              <View style={styles.performancePill}>
                <Text style={styles.performancePillText}>
                  {score >= 4
                    ? "চমৎকার!"
                    : score >= 3
                      ? "ভালো প্রস্তুতি!"
                      : "আরো অনুশীলন প্রয়োজন"}
                </Text>
              </View>
            </View>

            {/* স্কোরকার্ড ম্যাট্রিক্স */}
            <View style={styles.resultsStatsCard}>
              <View style={styles.matrixRow}>
                <View style={styles.matrixCol}>
                  <Text style={styles.matrixLabel}>মোট প্রশ্ন</Text>
                  <Text style={styles.matrixVal}>{QUIZ_QUESTIONS.length}</Text>
                </View>
                <View style={[styles.matrixCol, styles.statBorderLeft]}>
                  <Text style={[styles.matrixLabel, { color: "#10B981" }]}>
                    সঠিক
                  </Text>
                  <Text style={[styles.matrixVal, { color: "#10B981" }]}>
                    {score}
                  </Text>
                </View>
                <View style={[styles.matrixCol, styles.statBorderLeft]}>
                  <Text style={[styles.matrixLabel, { color: "#EF4444" }]}>
                    ভুল
                  </Text>
                  <Text style={[styles.matrixVal, { color: "#EF4444" }]}>
                    {QUIZ_QUESTIONS.length - score}
                  </Text>
                </View>
              </View>

              <View style={styles.matrixDivider} />

              <View style={styles.matrixRow}>
                <View style={styles.matrixCol}>
                  <Text style={styles.matrixLabel}>সঠিকতার হার</Text>
                  <Text style={[styles.matrixVal, { color: "#4F46E5" }]}>
                    {Math.round((score / QUIZ_QUESTIONS.length) * 100)}%
                  </Text>
                </View>
                <View style={[styles.matrixCol, styles.statBorderLeft]}>
                  <Text style={styles.matrixLabel}>ফাইনাল স্কোর</Text>
                  <Text style={[styles.matrixVal, { color: "#1F2937" }]}>
                    {(score - (QUIZ_QUESTIONS.length - score) * 0.25).toFixed(
                      2,
                    )}
                  </Text>
                </View>
              </View>
            </View>

            {/* স্কোর লিডারবোর্ডে যুক্ত করার ফর্ম */}
            <View style={styles.leaderboardEnrollCard}>
              <Text style={styles.enrollHeading}>🏆 মেধাতালিকায় যুক্ত হোন</Text>
              <Text style={styles.enrollDesc}>
                আপনার প্রাপ্ত নম্বরটি সাবমিট করে সারাদেশের শিক্ষার্থীদের
                রিয়েল-টাইম প্রতিযোগিতায় অংশ নিন।
              </Text>

              {!leaderboardAdded ? (
                <View style={styles.enrollForm}>
                  <TextInput
                    style={styles.enrollInput}
                    placeholder="আপনার নাম লিখুন"
                    value={userName}
                    onChangeText={setUserName}
                    placeholderTextColor="#9CA3AF"
                  />
                  <TextInput
                    style={styles.enrollInput}
                    placeholder="আপনার বিশ্ববিদ্যালয় / ডিস্ট্রিক্ট"
                    value={userInstitution}
                    onChangeText={setUserInstitution}
                    placeholderTextColor="#9CA3AF"
                  />
                  <TouchableOpacity
                    style={styles.submitScoreBtn}
                    onPress={handleAddToLeaderboard}
                  >
                    <Text style={styles.submitScoreBtnText}>
                      মেধাতালিকায় যুক্ত করুন
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.enrolledSuccessBox}>
                  <Text style={styles.successText}>
                    🎉 মেধাতালিকায় সাফল্যমণ্ডিত এন্ট্রি হয়েছে!
                  </Text>
                </View>
              )}
            </View>

            {/* সংক্ষিপ্ত পর্যালোচনা */}
            <Text style={styles.sectionHeading}>
              ভুল ও সঠিক উত্তর বিশ্লেষণ:
            </Text>
            <View style={{ gap: 10 }}>
              {QUIZ_QUESTIONS.map((q, idx) => {
                const historyItem = userAnswersHistory.find(
                  (h) => h.questionIndex === idx,
                );
                const isUserCorrect = historyItem
                  ? historyItem.isCorrect
                  : false;

                return (
                  <View key={idx} style={styles.reviewMiniCard}>
                    <Text style={styles.reviewMiniQuestion}>{q.question}</Text>
                    <Text
                      style={[
                        styles.reviewStatusLabel,
                        isUserCorrect
                          ? { color: "#10B981" }
                          : { color: "#EF4444" },
                      ]}
                    >
                      {isUserCorrect
                        ? "✓ আপনি সঠিক উত্তর দিয়েছেন"
                        : "✗ আপনার উত্তরটি ভুল ছিল"}
                    </Text>
                    <View style={styles.reviewMiniExplanation}>
                      <Text style={styles.explanationTextContent}>
                        {q.explanation}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>

            <View style={styles.resultsActionGroup}>
              <TouchableOpacity
                style={styles.actionBtnSecondary}
                onPress={() => setMobileScreen("home")}
              >
                <Text style={styles.actionBtnSecondaryText}>🏠 হোমে যান</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionBtnPrimary}
                onPress={startQuiz}
              >
                <Text style={styles.actionBtnPrimaryText}>🔄 আবার পরীক্ষা</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        ) : mobileScreen === "leaderboard" ? (
          /* ================= NATIONWIDE LEADERBOARD SCREEN ================= */
          <View style={styles.flexOne}>
            <View style={styles.backHeader}>
              <TouchableOpacity onPress={() => setMobileScreen("home")}>
                <Text style={styles.backBtnText}>← হোম</Text>
              </TouchableOpacity>
              <Text style={styles.headerTitleText}>সারাদেশের মেধাতালিকা</Text>
              <View style={{ width: 45 }} />
            </View>

            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="🔍 নাম বা বিশ্ববিদ্যালয় দিয়ে সার্চ..."
                placeholderTextColor="#9CA3AF"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>

            <ScrollView contentContainerStyle={styles.scrollPadding}>
              <View style={{ gap: 8 }}>
                {liveLeaderboard
                  .filter((candidate) => {
                    if (!searchQuery.trim()) return true;
                    const query = searchQuery.toLowerCase();
                    return (
                      candidate.name.toLowerCase().includes(query) ||
                      candidate.institution.toLowerCase().includes(query)
                    );
                  })
                  .map((candidate, idx) => {
                    const isCurrentUser = candidate.name === userName;
                    const rankStr = candidate.rank.replace("তম", "");

                    return (
                      <View
                        key={idx}
                        style={[
                          styles.leaderboardRowItem,
                          isCurrentUser && styles.leaderboardCurrentUserRow,
                        ]}
                      >
                        <View style={styles.candidateLeft}>
                          <View
                            style={[
                              styles.badgeCircle,
                              candidate.rank === "১ম" && styles.badgeGold,
                              candidate.rank === "২য়" && styles.badgeSilver,
                              candidate.rank === "৩য়" && styles.badgeBronze,
                            ]}
                          >
                            <Text style={styles.badgeText}>{rankStr}</Text>
                          </View>
                          <View style={{ marginLeft: 10 }}>
                            <View style={styles.nameRow}>
                              <Text style={styles.candidateNameText}>
                                {candidate.name}
                              </Text>
                              {isCurrentUser && (
                                <View style={styles.youIndicator}>
                                  <Text style={styles.youIndicatorText}>
                                    আপনি
                                  </Text>
                                </View>
                              )}
                            </View>
                            <Text style={styles.candidateInstText}>
                              {candidate.institution}
                            </Text>
                          </View>
                        </View>

                        <View style={styles.candidateRight}>
                          <Text style={styles.candidateScoreText}>
                            {typeof candidate.score === "number"
                              ? candidate.score.toFixed(2)
                              : candidate.score}
                          </Text>
                          <Text style={styles.candidateTimeText}>
                            সময়: {candidate.time} | ✓{candidate.correct}
                          </Text>
                        </View>
                      </View>
                    );
                  })}
              </View>
            </ScrollView>
          </View>
        ) : mobileScreen === "live_tracker" ? (
          /* ================= LIVE EXAM TRACKER SCREEN ================= */
          <View style={styles.flexOne}>
            <View style={styles.backHeader}>
              <TouchableOpacity onPress={() => setMobileScreen("home")}>
                <Text style={styles.backBtnText}>← হোম</Text>
              </TouchableOpacity>
              <Text style={styles.headerTitleText}>লাইভ এক্সাম ট্র্যাকার</Text>
              <View style={{ width: 45 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollPadding}>
              <View style={styles.trackerStatusCard}>
                <View style={styles.trackerStatusHeader}>
                  <Text style={styles.trackerStatusLabel}>
                    চলতি পরীক্ষা পর্যবেক্ষণ:
                  </Text>
                  <View style={styles.liveStatusPill}>
                    <View style={styles.livePulseDot} />
                    <Text style={styles.livePulseText}>সক্রিয় ট্র্যাকিং</Text>
                  </View>
                </View>

                <View style={styles.progressBarBg}>
                  <View
                    style={[
                      styles.progressBarFill,
                      {
                        width: `${((isQuizComplete ? QUIZ_QUESTIONS.length : currentQuestionIndex) / QUIZ_QUESTIONS.length) * 100}%`,
                      },
                    ]}
                  />
                </View>

                <View style={styles.trackerMetricsRow}>
                  <Text style={styles.trackerMetricSubText}>
                    লক করা উত্তর:{" "}
                    {isQuizComplete
                      ? QUIZ_QUESTIONS.length
                      : currentQuestionIndex}{" "}
                    / {QUIZ_QUESTIONS.length}টি
                  </Text>
                  <Text style={styles.trackerMetricSubText}>
                    সঠিকতার হার:{" "}
                    {isQuizComplete || userAnswersHistory.length > 0
                      ? `${Math.round((score / QUIZ_QUESTIONS.length) * 100)}%`
                      : "০%"}
                  </Text>
                </View>
              </View>

              <View style={styles.tentativeScoreBox}>
                <Text style={styles.tentativeLabel}>লাইভ অস্থায়ী নম্বর:</Text>
                <Text style={styles.tentativeValue}>
                  {(score - (userAnswersHistory.length - score) * 0.25).toFixed(
                    2,
                  )}
                </Text>
              </View>

              <Text style={styles.sectionHeading}>
                বাস্তব সময়ে লক করা রেসপন্স লগ:
              </Text>
              {userAnswersHistory.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Text style={styles.emptyCardText}>
                    কোনো উত্তর এখনো লক করা হয়নি। আজকের এক্সাম শুরু করলে এখানে
                    লাইভ ট্র্যাকিং সচল হবে।
                  </Text>
                </View>
              ) : (
                <View style={{ gap: 8 }}>
                  {userAnswersHistory.map((item, index) => {
                    const lettersOption = ["ক", "খ", "গ", "ঘ"];
                    return (
                      <View key={index} style={styles.trackerMiniLog}>
                        <Text style={styles.logTitleText}>
                          প্রশ্ন অনুচ্ছেদ {item.questionIndex + 1}
                        </Text>
                        <View style={styles.logMetrics}>
                          <View style={styles.letterPill}>
                            <Text style={styles.letterPillText}>
                              {lettersOption[item.selectedOptionIndex]}
                            </Text>
                          </View>
                          <View
                            style={[
                              styles.statusLogPill,
                              item.isCorrect
                                ? styles.logCorrectBg
                                : styles.logIncorrectBg,
                            ]}
                          >
                            <Text
                              style={
                                item.isCorrect
                                  ? styles.correctLogText
                                  : styles.incorrectLogText
                              }
                            >
                              {item.isCorrect ? "✓ সঠিক" : "✗ ভুল (-০.২৫)"}
                            </Text>
                          </View>
                        </View>
                      </View>
                    );
                  })}
                </View>
              )}
            </ScrollView>
          </View>
        ) : mobileScreen === "history" ? (
          /* ================= EXAM HISTORY ARCHIVE SCREEN ================= */
          <View style={styles.flexOne}>
            <View style={styles.backHeader}>
              <TouchableOpacity onPress={() => setMobileScreen("home")}>
                <Text style={styles.backBtnText}>← হোম</Text>
              </TouchableOpacity>
              <Text style={styles.headerTitleText}>পরীক্ষার ইতিহাস</Text>
              <View style={{ width: 45 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollPadding}>
              <View style={styles.historyHeaderRow}>
                <Text style={styles.historySectionLabel}>
                  অতীতের মক টেষ্ট আর্কাইভ:
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    Alert.alert(
                      "ইতিহাস মুছুন",
                      "আপনি কি পূর্ববর্তী সকল রেকর্ড পুরোপুরি ডিলিট করতে চান?",
                      [
                        { text: "বাতিল করুন", style: "cancel" },
                        {
                          text: "হ্যাঁ, মুছুন",
                          style: "destructive",
                          onPress: () => setPastTestHistory([]),
                        },
                      ],
                    );
                  }}
                >
                  <Text style={styles.deleteHistoryBtnText}>
                    ইতিহাস মুছুন 🗑️
                  </Text>
                </TouchableOpacity>
              </View>

              {pastTestHistory.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Text style={styles.emptyCardText}>
                    আর্কাইভে কোনো পরীক্ষার রেকর্ড নেই। পরীক্ষা সম্পন্ন করলে
                    ফলাফল এখানে স্বয়ংক্রিয়ভাবে সংরক্ষিত হবে।
                  </Text>
                </View>
              ) : (
                <View style={{ gap: 10 }}>
                  {pastTestHistory.map((item) => (
                    <View key={item.id} style={styles.historyCard}>
                      <View style={styles.historyCardTop}>
                        <View style={{ flex: 1, marginRight: 8 }}>
                          <Text style={styles.historyCardTitle}>
                            {item.title}
                          </Text>
                          <Text style={styles.historyCardDate}>
                            তারিখ: {item.date}
                          </Text>
                        </View>
                        <View style={styles.successPill}>
                          <Text style={styles.successPillText}>সফল 🏆</Text>
                        </View>
                      </View>

                      <View style={styles.historyCardBottom}>
                        <Text style={styles.historySpecText}>
                          সময়: {item.time}{" "}
                          {item.correct !== undefined
                            ? `| সঠিক: ${item.correct} | ভুল: ${item.incorrect}`
                            : ""}
                        </Text>
                        <View style={styles.historyScoreBox}>
                          <Text style={styles.historyScoreLabel}>স্কোর: </Text>
                          <Text style={styles.historyScoreVal}>
                            {item.score.toFixed(2)}
                          </Text>
                        </View>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </ScrollView>
          </View>
        ) : null}
      </View>

      {/* --- ৫. বাস্তবসম্মত মোবাইল বটম নেভিগেশন বার --- */}
      {isLoggedIn && mobileScreen !== "login" && mobileScreen !== "quiz" && (
        <View style={styles.bottomTabBar}>
          <TouchableOpacity
            style={styles.tabBtn}
            onPress={() => setMobileScreen("home")}
          >
            <Text
              style={[
                styles.tabIcon,
                mobileScreen === "home" && styles.tabActiveIcon,
              ]}
            >
              🏠
            </Text>
            <Text
              style={[
                styles.tabLabel,
                mobileScreen === "home" && styles.tabActiveLabel,
              ]}
            >
              মেডিক্যাল হোম
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tabBtn}
            onPress={() => setMobileScreen("leaderboard")}
          >
            <Text
              style={[
                styles.tabIcon,
                mobileScreen === "leaderboard" && styles.tabActiveIcon,
              ]}
            >
              🏆
            </Text>
            <Text
              style={[
                styles.tabLabel,
                mobileScreen === "leaderboard" && styles.tabActiveLabel,
              ]}
            >
              মেধাতালিকা
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tabBtn}
            onPress={() => setMobileScreen("live_tracker")}
          >
            <Text
              style={[
                styles.tabIcon,
                mobileScreen === "live_tracker" && styles.tabActiveIcon,
              ]}
            >
              ⚡
            </Text>
            <Text
              style={[
                styles.tabLabel,
                mobileScreen === "live_tracker" && styles.tabActiveLabel,
              ]}
            >
              ট্র্যাকার
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tabBtn}
            onPress={() => setMobileScreen("history")}
          >
            <Text
              style={[
                styles.tabIcon,
                mobileScreen === "history" && styles.tabActiveIcon,
              ]}
            >
              📜
            </Text>
            <Text
              style={[
                styles.tabLabel,
                mobileScreen === "history" && styles.tabActiveLabel,
              ]}
            >
              ইতিহাস
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

// --- স্টাইলিং শীট (Tailwind স্টাইলড React Native UI) ---
const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  flexOne: {
    flex: 1,
  },
  screenContainer: {
    flex: 1,
  },
  scrollPadding: {
    padding: 16,
    paddingBottom: 90,
  },

  // --- ২. লগইন স্ক্রিন স্টাইলস ---
  loginScroll: {
    padding: 24,
    paddingBottom: 48,
    flexGrow: 1,
    justifyContent: "center",
  },
  loginLogoContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  brandBadge: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: "#4F46E5", // Indigo-600
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    elevation: 4,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  brandBadgeText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: -1,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1F2937",
  },
  brandSub: {
    fontSize: 12,
    color: "#4F46E5",
    fontWeight: "bold",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginTop: 4,
  },
  brandDesc: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 12,
    paddingHorizontal: 12,
  },
  loginForm: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#4B5563",
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    fontSize: 13,
    color: "#1F2937",
  },
  rememberRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: "#4F46E5",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: "#4F46E5",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
  checkboxLabel: {
    fontSize: 12,
    color: "#4B5563",
  },
  forgotText: {
    fontSize: 12,
    color: "#4F46E5",
    fontWeight: "600",
  },
  loginBtn: {
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    elevation: 2,
  },
  loginBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  orDividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },
  orText: {
    fontSize: 12,
    color: "#9CA3AF",
    marginHorizontal: 12,
  },
  guestBtn: {
    backgroundColor: "#111827", // Slate dark
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 8,
  },
  guestBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  guestDesc: {
    fontSize: 10.5,
    color: "#9CA3AF",
    textAlign: "center",
  },

  // --- ৩. হোমপেজ স্টাইলস ---
  profileHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    marginBottom: 16,
  },
  profileMeta: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#4F46E5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  avatarText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
  welcomeSalute: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  welcomeName: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#1F2937",
    maxWidth: 140,
  },
  logoutBtn: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  logoutBtnText: {
    fontSize: 11,
    color: "#4B5563",
    fontWeight: "bold",
  },
  liveTestBanner: {
    backgroundColor: "#4F46E5",
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    elevation: 3,
  },
  liveIndicatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  livePulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#EF4444",
    marginRight: 6,
  },
  liveBadge: {
    fontSize: 9,
    backgroundColor: "#EF4444",
    color: "#FFFFFF",
    fontWeight: "black",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    textTransform: "uppercase",
  },
  liveBannerTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#FFFFFF",
    lineHeight: 22,
  },
  liveBannerSub: {
    fontSize: 11,
    color: "#E0E7FF",
    marginTop: 4,
  },
  liveBannerBtn: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
    marginTop: 12,
  },
  liveBannerBtnText: {
    color: "#4338CA",
    fontSize: 12,
    fontWeight: "bold",
  },
  quickStatsRow: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
  },
  statBorderLeft: {
    borderLeftWidth: 1,
    borderLeftColor: "#F3F4F6",
  },
  statLabel: {
    fontSize: 9.5,
    color: "#9CA3AF",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  statValue: {
    fontSize: 14,
    fontWeight: "900",
    color: "#1F2937",
    marginTop: 4,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#6B7280",
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  featureCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    width: "48.5%",
    padding: 14,
    marginBottom: 12,
    height: 100,
    justifyContent: "space-between",
    elevation: 1,
  },
  featureEmoji: {
    fontSize: 18,
  },
  featureTitle: {
    fontSize: 12.5,
    fontWeight: "bold",
    color: "#1F2937",
    marginTop: 4,
  },
  featureSub: {
    fontSize: 9,
    color: "#9CA3AF",
    marginTop: 2,
  },
  quoteCard: {
    backgroundColor: "#EEF2F6",
    borderWidth: 1,
    borderColor: "#DBEAFE",
    borderRadius: 12,
    padding: 10,
    marginBottom: 16,
  },
  quoteText: {
    fontSize: 11,
    color: "#1E3A8A",
    lineHeight: 16,
  },

  // --- ৪. এক্সাম বিশদ / সিলেবাস পেজ ---
  backHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    backgroundColor: "#FFFFFF",
  },
  backBtnText: {
    fontSize: 13,
    color: "#4B5563",
    fontWeight: "bold",
  },
  headerTitleText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1F2937",
  },
  examDetailCard: {
    backgroundColor: "#EEF2F6",
    borderColor: "#E0E7FF",
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  syllabusBadge: {
    fontSize: 9,
    backgroundColor: "#FEE2E2",
    color: "#DC2626",
    fontWeight: "900",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  examDetailTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1F2937",
    lineHeight: 21,
  },
  examDetailDesc: {
    fontSize: 11,
    color: "#6B7280",
    lineHeight: 16,
    marginTop: 4,
  },
  specsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  specBox: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    width: "48.5%",
    padding: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  specLabel: {
    fontSize: 9,
    color: "#9CA3AF",
    fontWeight: "bold",
  },
  specVal: {
    fontSize: 11.5,
    fontWeight: "900",
    color: "#1F2937",
    marginTop: 2,
  },
  specSub: {
    fontSize: 8.5,
    color: "#9CA3AF",
    marginTop: 2,
  },
  syllabusOutline: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  outlineTitle: {
    fontSize: 12.5,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 6,
  },
  outlineItem: {
    fontSize: 11,
    color: "#4B5563",
    lineHeight: 18,
    marginBottom: 4,
  },
  rulesCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  startExamBtn: {
    backgroundColor: "#111827",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    elevation: 3,
  },
  startExamBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  // --- ৫. একটিভ কুইজ রেন্ডারার ---
  quizHeaderBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    backgroundColor: "#FFFFFF",
  },
  progressSection: {
    flex: 1,
    marginRight: 16,
  },
  progressFractionLabel: {
    fontSize: 12,
    color: "#4B5563",
    marginBottom: 4,
  },
  boldText: {
    fontWeight: "bold",
    color: "#1F2937",
  },
  progressBarBg: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#10B981",
    borderRadius: 3,
  },
  timerBadge: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
  },
  timerEmoji: {
    marginRight: 4,
    fontSize: 13,
  },
  timerValueText: {
    fontSize: 12.5,
    fontWeight: "bold",
    color: "#1F2937",
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
  },
  questionCard: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#F3F4F6",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  questionCardText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1F2937",
    lineHeight: 24,
  },
  optionsList: {
    marginBottom: 16,
  },
  optionItem: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  selectedOptionItem: {
    borderColor: "#4F46E5",
    backgroundColor: "#EEF2F6",
  },
  correctOptionItem: {
    backgroundColor: "#D1FAE5",
    borderColor: "#10B981",
  },
  incorrectOptionItem: {
    backgroundColor: "#FEE2E2",
    borderColor: "#EF4444",
  },
  disabledOptionItem: {
    backgroundColor: "#F9FAFB",
    borderColor: "#E5E7EB",
    opacity: 0.6,
  },
  optionBullet: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  correctBullet: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
  },
  incorrectBullet: {
    backgroundColor: "#EF4444",
    borderColor: "#EF4444",
  },
  bulletLetterText: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#4B5563",
  },
  symbolIndicatorText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
  optionText: {
    fontSize: 14,
    color: "#374151",
    flex: 1,
  },
  correctOptionText: {
    color: "#065F46",
    fontWeight: "bold",
  },
  incorrectOptionText: {
    color: "#991B1B",
    fontWeight: "bold",
  },
  disabledOptionText: {
    color: "#9CA3AF",
  },
  explanationCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 24,
  },
  explanationHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  explanationTitle: {
    fontSize: 12.5,
    fontWeight: "bold",
    color: "#374151",
    marginLeft: 6,
  },
  explanationTextContent: {
    fontSize: 12.5,
    color: "#4B5563",
    lineHeight: 18,
  },
  quizFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
  },
  nextBtn: {
    backgroundColor: "#111827",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  nextBtnDisabled: {
    backgroundColor: "#F3F4F6",
  },
  nextBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  nextBtnTextDisabled: {
    color: "#9CA3AF",
  },

  // --- ৬. পরীক্ষার ফলাফল বোর্ড স্টেনসিল ---
  resultsHeader: {
    alignItems: "center",
    marginBottom: 20,
    marginTop: 10,
  },
  awardCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#D1FAE5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  resultsMainTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937",
  },
  performancePill: {
    backgroundColor: "#EEF2F6",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 6,
  },
  performancePillText: {
    fontSize: 11,
    color: "#4F46E5",
    fontWeight: "bold",
  },
  resultsStatsCard: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  matrixRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 4,
  },
  matrixCol: {
    flex: 1,
    alignItems: "center",
  },
  matrixLabel: {
    fontSize: 9.5,
    color: "#9CA3AF",
    textTransform: "uppercase",
  },
  matrixVal: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 4,
  },
  matrixDivider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 10,
  },
  leaderboardEnrollCard: {
    backgroundColor: "#EEF2F6",
    borderWidth: 1,
    borderColor: "#E0E7FF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  enrollHeading: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#1F2937",
  },
  enrollDesc: {
    fontSize: 10.5,
    color: "#6B7280",
    lineHeight: 15,
    marginTop: 4,
    marginBottom: 10,
  },
  enrollForm: {
    gap: 8,
  },
  enrollInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    fontSize: 12,
    color: "#1F2937",
  },
  submitScoreBtn: {
    backgroundColor: "#4F46E5",
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
    marginTop: 4,
  },
  submitScoreBtnText: {
    color: "#FFFFFF",
    fontSize: 11.5,
    fontWeight: "bold",
  },
  enrolledSuccessBox: {
    backgroundColor: "#D1FAE5",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  successText: {
    color: "#065F46",
    fontSize: 11.5,
    fontWeight: "bold",
  },
  reviewMiniCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 12,
  },
  reviewMiniQuestion: {
    fontSize: 12.5,
    fontWeight: "bold",
    color: "#1F2937",
    lineHeight: 18,
  },
  reviewStatusLabel: {
    fontSize: 11,
    fontWeight: "600",
    marginVertical: 4,
  },
  reviewMiniExplanation: {
    backgroundColor: "#F3F4F6",
    padding: 8,
    borderRadius: 6,
  },
  resultsActionGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 10,
  },
  actionBtnSecondary: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  actionBtnSecondaryText: {
    color: "#4B5563",
    fontSize: 12.5,
    fontWeight: "bold",
  },
  actionBtnPrimary: {
    flex: 1,
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  actionBtnPrimaryText: {
    color: "#FFFFFF",
    fontSize: 12.5,
    fontWeight: "bold",
  },

  // --- ৭. লিডারবোর্ড স্ক্রিন ---
  searchContainer: {
    padding: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  searchInput: {
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontSize: 12.5,
    color: "#1F2937",
  },
  leaderboardRowItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F3F4F6",
    borderRadius: 14,
    padding: 12,
    marginBottom: 2,
  },
  leaderboardCurrentUserRow: {
    backgroundColor: "#FEF3C7", // Warm amber highlight
    borderColor: "#FCD34D",
  },
  candidateLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  badgeCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeGold: {
    backgroundColor: "#FCD34D",
  },
  badgeSilver: {
    backgroundColor: "#E5E7EB",
  },
  badgeBronze: {
    backgroundColor: "#FDBA74",
  },
  badgeText: {
    fontSize: 9.5,
    fontWeight: "black",
    color: "#374151",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  candidateNameText: {
    fontSize: 12.5,
    fontWeight: "bold",
    color: "#1F2937",
    maxWidth: 110,
  },
  candidateInstText: {
    fontSize: 9.5,
    color: "#9CA3AF",
    marginTop: 2,
    maxWidth: 120,
  },
  youIndicator: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 3,
    marginLeft: 6,
  },
  youIndicatorText: {
    color: "#FFFFFF",
    fontSize: 7.5,
    fontWeight: "bold",
  },
  candidateRight: {
    alignItems: "flex-end",
  },
  candidateScoreText: {
    fontSize: 12.5,
    fontWeight: "900",
    color: "#4F46E5",
  },
  candidateTimeText: {
    fontSize: 8.5,
    color: "#9CA3AF",
    marginTop: 2,
  },

  // --- ৮. এক্সাম ট্র্যাকার লগ স্টাইলিং ---
  trackerStatusCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  trackerStatusHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  trackerStatusLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#4B5563",
  },
  liveStatusPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  livePulseText: {
    fontSize: 8.5,
    color: "#D97706",
    fontWeight: "bold",
    marginLeft: 4,
  },
  trackerMetricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  trackerMetricSubText: {
    fontSize: 9.5,
    color: "#9CA3AF",
  },
  tentativeScoreBox: {
    backgroundColor: "#EEF2F6",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  tentativeLabel: {
    fontSize: 11,
    color: "#4F46E5",
    fontWeight: "bold",
  },
  tentativeValue: {
    fontSize: 20,
    fontWeight: "900",
    color: "#4F46E5",
    marginTop: 2,
  },
  emptyCard: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#D1D5DB",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
  },
  emptyCardText: {
    fontSize: 11.5,
    color: "#9CA3AF",
    textAlign: "center",
    lineHeight: 18,
  },
  trackerMiniLog: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F3F4F6",
    borderLeftWidth: 4,
    borderLeftColor: "#4F46E5",
    borderRadius: 10,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  logTitleText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#4B5563",
  },
  logMetrics: {
    flexDirection: "row",
    alignItems: "center",
  },
  letterPill: {
    backgroundColor: "#F3F4F6",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 8,
  },
  letterPillText: {
    fontSize: 10.5,
    fontWeight: "bold",
    color: "#4B5563",
  },
  statusLogPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  logCorrectBg: {
    backgroundColor: "#D1FAE5",
  },
  logIncorrectBg: {
    backgroundColor: "#FEE2E2",
  },
  correctLogText: {
    color: "#065F46",
    fontSize: 9.5,
    fontWeight: "bold",
  },
  incorrectLogText: {
    color: "#991B1B",
    fontSize: 9.5,
    fontWeight: "bold",
  },

  // --- ৯. আর্কাইভ ইতিহাস ---
  historyHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  historySectionLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#4B5563",
  },
  deleteHistoryBtnText: {
    fontSize: 11,
    color: "#EF4444",
    fontWeight: "bold",
  },
  historyCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 14,
  },
  historyCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  historyCardTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#1F2937",
    lineHeight: 18,
  },
  historyCardDate: {
    fontSize: 10,
    color: "#9CA3AF",
    marginTop: 2,
  },
  successPill: {
    backgroundColor: "#D1FAE5",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  successPillText: {
    fontSize: 9,
    color: "#065F46",
    fontWeight: "black",
  },
  historyCardBottom: {
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  historySpecText: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  historyScoreBox: {
    flexDirection: "row",
    alignItems: "center",
  },
  historyScoreLabel: {
    fontSize: 9.5,
    color: "#9CA3AF",
    fontWeight: "bold",
  },
  historyScoreVal: {
    fontSize: 13.5,
    fontWeight: "900",
    color: "#4F46E5",
  },

  // --- ১০. বটম নেভিগেশন বার ---
  bottomTabBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: Platform.OS === "ios" ? 14 : 4,
    elevation: 8,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  tabBtn: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    height: "100%",
  },
  tabIcon: {
    fontSize: 16,
    opacity: 0.6,
  },
  tabActiveIcon: {
    opacity: 1,
  },
  tabLabel: {
    fontSize: 9,
    color: "#9CA3AF",
    fontWeight: "bold",
    marginTop: 4,
  },
  tabActiveLabel: {
    color: "#4F46E5",
  },
});
