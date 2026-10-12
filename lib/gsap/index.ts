import gsap from 'gsap'
import { Observer } from 'gsap/Observer'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, Observer)

export { gsap, Observer, ScrollSmoother, ScrollTrigger, SplitText }
