import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, Trophy, RotateCcw, Brain } from 'lucide-react';
import { toast } from 'sonner';

export default function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [answers, setAnswers] = useState([]);

  const quizQuestions = [
    {
      question: 'Wilayah persebaran mana yang meliputi Sumatera, Jawa, dan Kalimantan?',
      options: ['Oriental', 'Australis', 'Wallacea', 'Paleartik'],
      correctAnswer: 0,
      explanation:
        'Wilayah Oriental meliputi Sumatera, Jawa, Kalimantan, dan Bali dengan fauna yang mirip dengan Asia daratan.',
    },
    {
      question: 'Hewan mana yang merupakan fauna endemik wilayah Wallacea?',
      options: ['Harimau', 'Anoa', 'Pelikan Timor', 'Gajah'],
      correctAnswer: 1,
      explanation:
        'Anoa adalah banteng kerdil yang hanya ditemukan di wilayah Wallacea, khususnya Sulawesi.',
    },
    {
      question: 'Apa yang dimaksud dengan Garis Wallace?',
      options: [
        'Batas antara Indonesia dan Malaysia',
        'Garis yang memisahkan fauna Oriental dan Australis',
        'Jalur migrasi burung',
        'Batas laut teritorial',
      ],
      correctAnswer: 1,
      explanation:
        'Garis Wallace adalah garis imajiner yang memisahkan fauna Oriental di barat dan Australis di timur Indonesia.',
    },
    {
      question: 'Wilayah Australis di Indonesia meliputi?',
      options: [
        'Sumatera dan Kalimantan',
        'Sulawesi dan Maluku',
        'Papua dan Kepulauan Aru',
        'Jawa dan Bali',
      ],
      correctAnswer: 2,
      explanation:
        'Wilayah Australis meliputi Papua dan Kepulauan Aru dengan fauna yang mirip dengan Australia seperti marsupial.',
    },
    {
      question: 'Monyet Wolay memiliki ciri fisik menonjol berupa?',
      options: [
        'Bulu cokelat dengan ekor panjang',
        'Tubuh belang-belang',
        'Tubuh kecil dan ekor panjang',
        'Rambut hitam dengan jambul di kepala',
      ],
      correctAnswer: 3,
      explanation:
        'Monyet Wolay memiliki ciri fisik terdapat rambut hitam berbentuk jambul di atas kepalanya.',
    },
    {
      question: 'Pelikan Timor biasa mencari makan di?',
      options: [
        'Padang Pasir',
        'Gunung Tinggi',
        'Perairan Dangkal',
        'Sawah Kering',
      ],
      correctAnswer: 2,
      explanation:
        'Pelikan Timor mencari ikan di danau, rawa, atau perairan dangkal lain yang terbuka.',
    },
    {
      question: 'Anoa adalah hewan yang termasuk dalam kategori?',
      options: [
        'Karnivora',
        'Omnivora',
        'Insektivora',
        'Herbivora',
      ],
      correctAnswer: 3,
      explanation:
        'Anoa termasuk hewan herbivora karena memakan daun, rumput, dan tumbuhan hutan.',
    },
    {
      question: 'Persebaran monyet dige terdapat di?',
      options: [
        'Gorontalo dan Sulawesi Tengah',
        'Bali',
        'Lombok',
        'Papua',
      ],
      correctAnswer: 0,
      explanation:
        'Monyet dige adalah satwa endemik Sulawesi bagian tengah dan utara.',
    },
    {
      question: 'Kakatua Sulphurea berasal dari wilayah?',
      options: [
        'Oriental',
        'Australis',
        'Peralihan',
        'Wallacea',
      ],
      correctAnswer: 1,
      explanation:
        'Kakatua Sulphurea hidup di Nusa Tenggara Timur dan sebagian pulau-pulau kecil timur. Daerah ini termasuk wilayah Australis.',
    },
    {
      question: 'Jika hewan ditemukan hanya di Sulawesi Utara dan pulau kecil sekitarnya, maka persebaran itu adalah contoh?',
      options: [
        'Endemik Oriental',
        'Endemik Autralis',
        'Endemik Waleca',
        'Endemik Peralihan',
      ],
      correctAnswer: 3,
      explanation:
        'Wilayah Sulawesi, termasuk Sulawesi Utara dan pulau-pulau kecil di sekitarnya (seperti Pulau Manado Tua, Pulau Lembeh, dan Kepulauan Talaud), berada di dalam zona endemik peralihan.',
    },
  ];

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) {
      toast.error('Silakan pilih jawaban terlebih dahulu');
      return;
    }

    const isCorrect = selectedAnswer === quizQuestions[currentQuestion].correctAnswer;
    const newAnswers = [...answers, { question: currentQuestion, answer: selectedAnswer, correct: isCorrect }];
    setAnswers(newAnswers);

    if (isCorrect) {
      setScore(score + 1);
      toast.success('Jawaban benar!', {
        description: quizQuestions[currentQuestion].explanation,
      });
    } else {
      toast.error('Jawaban kurang tepat', {
        description: quizQuestions[currentQuestion].explanation,
      });
    }

    setShowResult(true);

    // Move to next question after delay
    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setQuizCompleted(true);
      }
    }, 3000);
  };

  const handleResetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
    setAnswers([]);
  };

  const progressPercentage = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const finalScorePercentage = (score / quizQuestions.length) * 100;

  return (
    <section id="quiz" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Badge className="mb-4 bg-primary text-primary-foreground">
            <Brain className="w-3 h-3 mr-1" />
            Uji Pengetahuan
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Saatnya Kuis
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            Uji pemahaman Anda tentang persebaran fauna di Indonesia
          </p>
        </div>

        {/* Quiz Container */}
        <div className="max-w-3xl mx-auto">
          {!quizCompleted ? (
            <Card className="p-6 md:p-8">
              {/* Progress */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">
                    Pertanyaan {currentQuestion + 1} dari {quizQuestions.length}
                  </span>
                  <span className="text-sm font-medium text-primary">
                    Skor: {score}/{quizQuestions.length}
                  </span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>

              {/* Question */}
              <div className="mb-8">
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-6 leading-relaxed">
                  {quizQuestions[currentQuestion].question}
                </h3>

                {/* Options */}
                <RadioGroup value={selectedAnswer?.toString()} onValueChange={(value) => handleAnswerSelect(parseInt(value))}>
                  <div className="space-y-3">
                    {quizQuestions[currentQuestion].options.map((option, index) => {
                      const isSelected = selectedAnswer === index;
                      const isCorrect = index === quizQuestions[currentQuestion].correctAnswer;
                      const showCorrectness = showResult;

                      return (
                        <div
                          key={index}
                          className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-smooth cursor-pointer ${
                            showCorrectness
                              ? isCorrect
                                ? 'border-success bg-success/10'
                                : isSelected
                                ? 'border-destructive bg-destructive/10'
                                : 'border-border bg-card'
                              : isSelected
                              ? 'border-primary bg-primary/5'
                              : 'border-border bg-card hover:border-primary/50'
                          }`}
                        >
                          <RadioGroupItem value={index.toString()} id={`option-${index}`} disabled={showResult} />
                          <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-sm md:text-base">
                            {option}
                          </Label>
                          {showCorrectness && isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                          )}
                          {showCorrectness && isSelected && !isCorrect && (
                            <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </RadioGroup>
              </div>

              {/* Submit Button */}
              {!showResult && (
                <Button onClick={handleSubmitAnswer} size="lg" className="w-full" disabled={selectedAnswer === null}>
                  Kirim Jawaban
                </Button>
              )}

              {/* Explanation */}
              {showResult && (
                <div
                  className={`p-4 rounded-lg border-2 ${
                    selectedAnswer === quizQuestions[currentQuestion].correctAnswer
                      ? 'border-success bg-success/10'
                      : 'border-destructive bg-destructive/10'
                  }`}
                >
                  <p className="text-sm text-foreground">{quizQuestions[currentQuestion].explanation}</p>
                </div>
              )}
            </Card>
          ) : (
            // Quiz Complete
            <Card className="p-8 md:p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">Kuis Selesai!</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Skor Anda: {score} dari {quizQuestions.length} ({Math.round(finalScorePercentage)}%)
              </p>

              {/* Score Message */}
              <div className="mb-8">
                {finalScorePercentage === 100 && (
                  <p className="text-success font-semibold">Sempurna! Anda menguasai materi ini dengan baik!</p>
                )}
                {finalScorePercentage >= 70 && finalScorePercentage < 100 && (
                  <p className="text-primary font-semibold">Bagus! Pemahaman Anda tentang persebaran wilayah sudah baik!</p>
                )}
                {finalScorePercentage >= 50 && finalScorePercentage < 70 && (
                  <p className="text-foreground font-semibold">Cukup baik! Terus belajar untuk meningkatkan pemahaman!</p>
                )}
                {finalScorePercentage < 50 && (
                  <p className="text-muted-foreground font-semibold">
                    Jangan menyerah! Pelajari kembali materi dan coba lagi!
                  </p>
                )}
              </div>

              <Button onClick={handleResetQuiz} size="lg" className="gap-2">
                <RotateCcw className="w-5 h-5" />
                Ulangi Kuis
              </Button>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
