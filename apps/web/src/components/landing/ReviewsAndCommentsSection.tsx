import { MessageSquarePlus, Star, ThumbsUp } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'

interface PublicComment {
  id: string
  author: string
  role: string
  city: string
  rating: number
  text: string
  postedAt: string
}

const CSAT_METRICS = [
  ['4.9 / 5.0', 'Average Platform Rating'],
  ['98.2%', 'Customer Satisfaction (CSAT)'],
  ['96.4%', '4h Lead SLA Compliance'],
  ['140+', 'Verified Agency Reviews'],
] as const

const FEATURED_REVIEWS = [
  {
    name: 'Siddharth Deshpande',
    role: 'Managing Partner · Pune',
    rating: 5,
    quote:
      'Moving our 18 agents off scattered WhatsApp sheets to the 12-stage CRM + Token POS cut follow-up leaks to near zero.',
  },
  {
    name: 'Kavita Subramanian',
    role: 'Property Owner · Bengaluru',
    rating: 5,
    quote:
      'I can see every RERA document, site visit rating, and commission term in one place without chasing anyone.',
  },
  {
    name: 'Rohan Malhotra',
    role: 'Homebuyer · Mumbai',
    rating: 5,
    quote:
      'Every listing I shortlisted had a verified MahaRERA ID and transparent price per sq.ft comparison.',
  },
]

const SEED_COMMENTS: PublicComment[] = [
  {
    id: 'CMT-101',
    author: 'Ananya Krishnan',
    role: 'Real Estate Agent',
    city: 'Bengaluru',
    rating: 5,
    text: 'The Deal & Token POS receipt generator is super clean for client site-visit closures.',
    postedAt: '2 hours ago',
  },
  {
    id: 'CMT-102',
    author: 'Vikram Joshi',
    role: 'Buyer / Tenant',
    city: 'Pune',
    rating: 5,
    text: 'Love the Warm Stone UI and clear RERA badges on every listing.',
    postedAt: 'Yesterday',
  },
]

export function ReviewsAndCommentsSection() {
  const [comments, setComments] = useState<PublicComment[]>(SEED_COMMENTS)
  const [author, setAuthor] = useState('')
  const [role, setRole] = useState('Buyer / Tenant')
  const [city, setCity] = useState('Bengaluru')
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')

  const handlePostComment = (e: FormEvent) => {
    e.preventDefault()
    if (!author.trim() || !text.trim()) return

    const next: PublicComment = {
      id: `CMT-${Date.now().toString().slice(-4)}`,
      author: author.trim(),
      role,
      city,
      rating,
      text: text.trim(),
      postedAt: 'Just now',
    }
    setComments((prev) => [next, ...prev])
    setAuthor('')
    setText('')
  }

  return (
    <section id="reviews" className="scroll-mt-24 mx-auto max-w-6xl space-y-8">
      <div className="space-y-2 max-w-2xl">
        <NeuBadge tone="teal">
          <ThumbsUp className="h-3.5 w-3.5" />
          Customer Satisfaction &amp; Public Reviews
        </NeuBadge>
        <h2 className="font-display text-2xl sm:text-3xl font-bold">
          Trusted by agencies, owners &amp; homebuyers.
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Verified satisfaction metrics, customer testimonials, and live public
          feedback.
        </p>
      </div>

      {/* Customer Satisfaction (CSAT) Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {CSAT_METRICS.map(([value, label]) => (
          <NeuCard key={label} variant="sm" className="text-center py-4 space-y-1">
            <p className="font-display font-mono-num text-xl sm:text-2xl font-extrabold text-[var(--accent-primary)]">
              {value}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">{label}</p>
          </NeuCard>
        ))}
      </div>

      {/* Featured Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {FEATURED_REVIEWS.map((rev) => (
          <NeuCard key={rev.name} className="flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-[var(--accent-amber)]">
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                &ldquo;{rev.quote}&rdquo;
              </p>
            </div>
            <div className="pt-3 border-t border-[var(--border-subtle)]">
              <p className="font-display text-sm font-bold">{rev.name}</p>
              <p className="text-xs text-[var(--text-muted)]">{rev.role}</p>
            </div>
          </NeuCard>
        ))}
      </div>

      {/* Public Comments + Leave a Review */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <NeuCard className="lg:col-span-5 space-y-4">
          <h3 className="font-display text-base font-bold flex items-center gap-2">
            <MessageSquarePlus className="h-4 w-4 text-[var(--accent-primary)]" />
            Leave a Public Comment / Review
          </h3>

          <form onSubmit={handlePostComment} className="space-y-3 text-xs">
            <NeuInput
              id="review-author"
              name="reviewAuthor"
              required
              placeholder="Your Name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                aria-label="Reviewer Role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="neu-inset neu-focus min-h-[42px] rounded-xl px-3 bg-transparent"
              >
                <option value="Buyer / Tenant">Buyer / Tenant</option>
                <option value="Real Estate Agent">Real Estate Agent</option>
                <option value="Property Owner">Property Owner</option>
                <option value="Brokerage Admin">Brokerage Admin</option>
              </select>
              <select
                aria-label="Reviewer City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="neu-inset neu-focus min-h-[42px] rounded-xl px-3 bg-transparent"
              >
                <option value="Bengaluru">Bengaluru</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Pune">Pune</option>
                <option value="Gurugram">Gurugram</option>
                <option value="Kolkata">Kolkata</option>
              </select>
            </div>

            <div className="flex items-center justify-between neu-inset rounded-xl px-3 py-2">
              <span className="font-semibold text-[var(--text-secondary)]">
                Satisfaction Rating
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`Rate ${star} stars`}
                    onClick={() => setRating(star)}
                    className={`p-1 cursor-pointer ${
                      star <= rating
                        ? 'text-[var(--accent-amber)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    <Star
                      className={`h-4 w-4 ${star <= rating ? 'fill-current' : ''}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <textarea
              id="review-comment"
              name="reviewComment"
              required
              rows={3}
              placeholder="Share your experience with eRealEstateMS..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="neu-inset neu-focus w-full rounded-xl px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] bg-transparent"
            />

            <NeuButton type="submit" variant="primary" className="w-full">
              Post Public Comment
            </NeuButton>
          </form>
        </NeuCard>

        <div className="lg:col-span-7 space-y-3">
          {comments.map((c) => (
            <NeuCard key={c.id} variant="sm" className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold">
                    {c.author}
                  </span>
                  <NeuBadge tone="neutral">{c.role}</NeuBadge>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {c.city}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-0.5 text-[var(--accent-amber)]">
                    {Array.from({ length: c.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {c.postedAt}
                  </span>
                </div>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">{c.text}</p>
            </NeuCard>
          ))}
        </div>
      </div>
    </section>
  )
}
