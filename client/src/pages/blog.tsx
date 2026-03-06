import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Helmet } from 'react-helmet';
import { useState } from 'react';


// BRAVE storytelling photos
import storytelling from "@assets/portrait-2.jpg";
import communityVoices from "@assets/radical-meetup-3.jpg";
import traciPhoto from "@assets/Traci_Hurling_(2)_1772449403304.jpeg";
import shainaPhoto from "@assets/Shaina_Kemp_(2)_1772449881132.jpeg";
import traciPhoto2 from "@assets/Traci_Hurling_(2)_1772450289626.jpeg";
import veronicaPhoto from "@assets/Veronica_Adams_1772450461026.jpeg";
import traciPhoto3 from "@assets/Traci_Hurling_(2)_1772450670369.jpeg";
import tamiaPhoto from "@assets/Tamia_Hendricks_1772453013575.jpeg";
import freedomDayImg from "@assets/freedom-day-image_1772453585287.jpeg";
import amahnPhoto from "@assets/Amahn_Heuvel_Alumni_jpg_1772453975792.jpeg";
import chelseaPhoto from "@assets/BRAVE-Chelsea_1772456901095.png";
import conservationPhoto from "@assets/IMG_0864-scaled_1772459447459.jpg";
import amahnGradPhoto from "@assets/Amahn_1772459670911.jpeg";
import girlsResilientPhoto from "@assets/Girls-should-have-the-right-to-become-resilient-bright-inquisi_1772463816673.png";
import powerOfListeningPhoto from "@assets/THE-POWER-OF-LISTENING_1772465797733.png";
import saFlagPhoto from "@assets/IMG-20220427-WA0001-3_1772465979943.jpg";
import strikeAWomanPhoto from "@assets/Strike-a-woman_1772466198775.png";
import theslinPhoto from "@assets/Theslin_Liebenberg_1772466360192.jpeg";
import fairozaPhoto from "@assets/IMG-20210327-WA0010_1772466513632.jpg";
import mountainTopPhoto from "@assets/20201016_072001-scaled_1772466670043.jpg";
import patsyPhoto from "@assets/IMG-20191111-WA0045_1772466834267.jpg";
import michePhoto from "@assets/Miche_Williams__1772467096889.jpeg";
import michePhoto2 from "@assets/Miche_Williams__1772467395837.jpeg";
import auderyInterviewPhoto from "@assets/20210206_150839-scaled_1772467539294.jpg";
import ameeraPhoto from "@assets/Ameera_Allie_1772467760842.jpeg";
import isisPhoto from "@assets/Copy-of-Isis_1772468018746.jpg";
import roadTripBusPhoto from "@assets/c22746db-d5ce-4d47-90dc-1d8c1c6bcdde_1772468209568.jpg";
import auderyProfilePhoto from "@assets/Audery_profile_1772468407396.jpeg";
import alumsPhoto from "@assets/Unknown_1772468665392.jpeg";
import braveNewsPhoto from "@assets/189537_373818706020764_429577697_n_1772469148544.jpg";
import storiesFromRoadPhoto from "@assets/13001294_991832724219356_5573586209174522953_n_1772469339048.jpg";
import rockGirlsPhoto from "@assets/Group-1_1772469561964.jpg";
import braveLogo from "@assets/brave-logo-teal.png";
import micheVideoPhoto from "@assets/Miche_Williams__1772469721400.jpeg";
import auderyVideoPhoto from "@assets/20210206_150839-scaled_1772469947523.jpg";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<number | null>(null);
  const [visiblePosts, setVisiblePosts] = useState(6);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [isVideoDialogOpen, setIsVideoDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const blogPosts = [
    {
      id: 1,
      title: "Activism, Education and Knowledge-Sharing",
      excerpt: "How does participating in the 16 Days of Activism campaign add any value in a time of hopelessness and complacency? By Traci Hurling According to the SAPS Crime",
      content: "How does participating in the 16 Days of Activism campaign add any value in a time of hopelessness and complacency? By Traci Hurling According to the SAPS Crime Statistics, in South Africa, one in four men admit to committing rape, and one in three women report being sexually assaulted. These statistics are deeply troubling and show the urgent need for advocacy and education around gender-based violence. The 16 Days of Activism campaign provides an important platform to raise awareness, educate communities, and advocate for systemic change. Through knowledge-sharing and community engagement, we can work together to create safer spaces for women and girls. Education is our most powerful tool in combating these issues and creating lasting change in our communities.",
      author: "Traci Hurling",
      date: "2023-12-05",
      category: "Uncategorized",
      image: traciPhoto,
      slug: "activism-education-knowledge-sharing",
      externalUrl: "https://brave-girl.org/?p=5724"
    },
    {
      id: 2,
      title: "What does it mean to be a Woman",
      excerpt: "Being woman is a gift that we've been blessed with. Being woman for many is motherhood, marriage and becoming a housewife. Being woman is being a",
      content: "Being woman is a gift that we've been blessed with. Being woman for many is motherhood, marriage and becoming a housewife. Being woman is being a nurturer, a caregiver, and a source of strength. But being a woman is so much more than these traditional roles. Being a woman means having the power to lead, to inspire, to create change in our communities. It means having dreams and ambitions that extend beyond societal expectations. Being a woman in today's world means fighting for equality, standing up for our rights, and supporting other women in their journeys. We are leaders, innovators, and change-makers. We are strong, resilient, and capable of achieving anything we set our minds to.",
      author: "Shaina Kemp",
      date: "2023-11-29",
      category: "Uncategorized",
      image: shainaPhoto,
      slug: "what-does-it-mean-to-be-woman",
      externalUrl: "https://brave-girl.org/?p=5721"
    },
    {
      id: 3,
      title: "Reflection on the Gang Violence",
      excerpt: "The last 5 months our community was badly affected by gang violence. This really numbed me as a community worker. I've been working for the last",
      content: "The last 5 months our community was badly affected by gang violence. This really numbed me as a community worker. I've been working for the last 10 years in this community, and I have never experienced such fear and helplessness. Children couldn't go to school, families couldn't leave their homes, and the sound of gunshots became a daily reality. As a community worker, I felt overwhelmed and powerless in the face of such violence. But we cannot give up. We must continue to work together as a community to find solutions. We need to create safe spaces for our children, provide alternatives to gang involvement, and address the root causes of this violence - poverty, unemployment, and lack of opportunities. Our young people deserve better, and we must fight for their future.",
      author: "Community Worker",
      date: "2023-11-27",
      category: "Uncategorized",
      image: veronicaPhoto,
      slug: "reflection-gang-violence",
      externalUrl: "https://brave-girl.org/?p=5718"
    },
    {
      id: 4,
      title: "Heritage and Housing: How Apartheid infrastructure and spatial planning continue to exacerbate the social challenges in Manenberg",
      excerpt: "In celebrating Heritage Month and Heritage Day, it is important to celebrate how much improvement we have made as a nation, but also what and whom",
      content: "In celebrating Heritage Month and Heritage Day, it is important to celebrate how much improvement we have made as a nation, but also what and whom we have left behind. The legacy of apartheid continues to shape our communities today, particularly in areas like Manenberg where spatial planning was designed to separate and marginalize. The housing crisis, overcrowding, and lack of basic services are direct results of these historical injustices. We cannot move forward without acknowledging and addressing these structural inequalities. Our heritage includes both the beauty of our culture and the pain of our past. True transformation requires us to confront these realities and work towards creating more equitable communities where everyone has access to decent housing, education, and opportunities.",
      author: "Traci Hurling",
      date: "2023-09-27",
      category: "News Articles",
      image: traciPhoto2,
      slug: "heritage-housing-apartheid-infrastructure",
      externalUrl: "https://brave-girl.org/?p=5709"
    },
    {
      id: 5,
      title: "National Women's Day 2023: Celebrating Women in Sports",
      excerpt: "August is Women's Month in South Africa, and it is an opportunity to spotlight all that our women are and have achieved. Besides the month having",
      content: "August is Women's Month in South Africa, and it is an opportunity to spotlight all that our women are and have achieved. Besides the month having significance, the 9th of August is a public holiday in South Africa known as National Women's Day. This day commemorates the march of 20,000 women who protested against the pass laws in 1956. Today, we celebrate women in all spheres of life, including sports. Women in sports have shown incredible determination, breaking barriers and setting new standards. From our local communities to international stages, South African women athletes continue to inspire young girls to pursue their dreams. Sports provide a platform for empowerment, building confidence, and developing leadership skills that extend far beyond the playing field.",
      author: "Traci Hurling",
      date: "2023-08-09",
      category: "News Articles",
      image: traciPhoto3,
      slug: "national-womens-day-2023-sports",
      externalUrl: "https://brave-girl.org/?p=5702"
    },
    {
      id: 6,
      title: "My soul is fighting for Freedom Day",
      excerpt: "My soul is fighting for Freedom Day I don't know why but it's fighting to be honest I'm praying to myself day by day until it's gonna arrive the day",
      content: "My soul is fighting for Freedom Day. I don't know why but it's fighting, to be honest. I'm praying to myself day by day until it's gonna arrive - the day when we truly experience the freedom our ancestors fought for. Freedom Day reminds us of the sacrifices made and the progress achieved, but it also forces us to question whether we are truly free. Freedom is not just about political liberation; it's about economic freedom, social justice, and equality. As young people, we carry the responsibility to continue the fight for true freedom - freedom from poverty, violence, and inequality. Our souls fight because we know that the journey to complete liberation is not over.",
      author: "Youth Reporter",
      date: "2023-06-01",
      category: "News Articles",
      image: tamiaPhoto,
      slug: "soul-fighting-freedom-day",
      externalUrl: "https://brave-girl.org/?p=5696"
    },
    {
      id: 7,
      title: "We celebrate Freedom Day, But are we really Free?",
      excerpt: "Freedom Day stems from the first post-apartheid election held on 27th of April 1994 where citizens from all race groups in South Africa over the age of",
      content: "Freedom Day stems from the first post-apartheid election held on 27th of April 1994 where citizens from all race groups in South Africa over the age of 18 were allowed to vote. This historic day marked the end of apartheid and the beginning of a democratic South Africa. But as we celebrate this important milestone, we must ask ourselves: are we really free? While we have political freedom, many of us still face economic bondage, social inequality, and systemic barriers. True freedom means having access to quality education, healthcare, employment opportunities, and safe communities. For young people in townships like Manenberg, freedom is still a dream deferred. We must continue to work towards a society where everyone can truly experience the freedom our constitution promises.",
      author: "Youth Reporter",
      date: "2023-04-27",
      category: "Uncategorized",
      image: braveLogo,
      slug: "freedom-day-really-free",
      containImage: true,
      externalUrl: "https://brave-girl.org/?p=5691"
    },
    {
      id: 8,
      title: "Because I am a Woman",
      excerpt: "Have you ever told someone, \"let me know when you get home\" or \"remember to share your uber ride\"? If you have, then you probably understand",
      content: "Have you ever told someone, 'let me know when you get home' or 'remember to share your uber ride'? If you have, then you probably understand the daily reality of being a woman in our society. These simple phrases reflect the constant awareness we must have about our safety. Because I am a woman, I must be vigilant about my surroundings, careful about where I go and when. Because I am a woman, I face discrimination in the workplace, unequal pay, and limited opportunities. But because I am a woman, I am also strong, resilient, and capable of creating change. Being a woman means carrying the burden of societal expectations while fighting for our rights and dignity. It means supporting other women and lifting each other up. We refuse to be silenced or marginalized. Our voices matter, our stories matter, and our fight for equality continues.",
      author: "Youth Reporter",
      date: "2022-12-10",
      category: "News Articles",
      image: amahnPhoto,
      slug: "because-i-am-woman",
      externalUrl: "https://brave-girl.org/?p=5678"
    },
    {
      id: 9,
      title: "Donate To Educate",
      excerpt: "Brave Rock Girl's mission is to inspire and empower future girl leaders and over the past couple of years we increased our support for the 90",
      content: "Brave Rock Girl's mission is to inspire and empower future girl leaders, and over the past couple of years we increased our support for the 90 girls in our programme. Education is the foundation of empowerment, and through your donations, we can continue to provide educational opportunities, mentorship, and life skills training to young women in our communities. Every donation, no matter the size, makes a direct impact on a girl's life. Your support helps us provide school supplies, transportation to educational events, and access to technology and resources that many of our girls wouldn't otherwise have. When you donate to educate, you're not just supporting one girl - you're investing in an entire community. Educated girls become empowered women who create positive change in their families and communities. Together, we can break the cycle of poverty and create a brighter future for all.",
      author: "BRAVE Team",
      date: "2022-12-02",
      category: "News Articles",
      image: braveLogo,
      slug: "donate-to-educate",
      containImage: true,
      externalUrl: "https://brave-girl.org/?p=5674"
    },
    {
      id: 10,
      title: "Celebrating Girls in Conservation",
      excerpt: "Brave Rock Girl (BRAVE) inspires and empowers girl leaders and its Daring Disa / Girls in Conservation (DDP) programme is one of the ways it does so.",
      content: "Brave Rock Girl (BRAVE) inspires and empowers girl leaders and its Daring Disa / Girls in Conservation (DDP) programme is one of the ways it does so. Twenty-two high school girls graduated from the programme, celebrating their learning experiences and the positive impact of conservation education. Through hands-on activities in nature, the girls developed leadership skills, environmental awareness, and a deeper connection to the natural world around them.",
      author: "BRAVE Team",
      date: "2022-10-07",
      category: "News Articles",
      image: conservationPhoto,
      slug: "celebrating-girls-in-conservation",
      externalUrl: "https://brave-girl.org/?p=5669"
    },
    {
      id: 11,
      title: "Women's month: We Are Stronger Together",
      excerpt: "It is the month of August when South Africa commemorates the women who fought for our rights in the face of racism.",
      content: "It is the month of August when South Africa commemorates the women who fought for our rights in the face of racism. Women's Month is a time to reflect on the progress we have made and the challenges that remain. Together, we are stronger - when women support each other, we create unstoppable forces for change in our communities and beyond.",
      author: "BRAVE Team",
      date: "2022-09-01",
      category: "News Articles",
      image: amahnGradPhoto,
      slug: "womens-month-stronger-together",
      externalUrl: "https://brave-girl.org/?p=5646"
    },
    {
      id: 12,
      title: "Open Letter to Brave Rock Girl Parents",
      excerpt: "Dear Parents, It is with a heavy heart and hope for the future that I write to you today.",
      content: "Dear Parents, It is with a heavy heart and hope for the future that I write to you today. As we navigate the challenges facing our community, we want you to know that BRAVE remains committed to supporting your daughters and your families. Together, we will continue to create safe spaces and opportunities for our girls to grow, learn, and lead.",
      author: "BRAVE Team",
      date: "2022-06-03",
      category: "News Articles",
      image: braveLogo,
      containImage: true,
      slug: "open-letter-brave-parents",
      externalUrl: "https://brave-girl.org/?p=5640"
    },
    {
      id: 13,
      title: "The Power of Listening",
      excerpt: "We all experience days where we feel tired, drained, mentally exhausted and if that's not enough you have to balance work and your personal life.",
      content: "We all experience days where we feel tired, drained, mentally exhausted and if that's not enough you have to balance work and your personal life and sometimes it becomes too much to deal with. The power of listening - truly listening - can make all the difference. When someone takes the time to hear your story, to understand your struggles, it creates a connection that heals and empowers.",
      author: "BRAVE Team",
      date: "2022-05-13",
      category: "News Articles",
      image: braveLogo,
      containImage: true,
      slug: "power-of-listening",
      externalUrl: "https://brave-girl.org/?p=5634"
    },
    {
      id: 14,
      title: "Reflections on Freedom 28 years later",
      excerpt: "The government's official statement on Freedom Day calls on South Africans to 'pull together' over the coming weeks and months to continue the fight.",
      content: "The government's official statement on Freedom Day calls on South Africans to 'pull together' over the coming weeks and months to continue the fight against COVID-19. But 28 years after our first democratic election, we must reflect on what freedom truly means for communities like Manenberg. While we celebrate the progress made, we must also acknowledge the challenges that persist and continue working towards true liberation for all.",
      author: "BRAVE Team",
      date: "2022-04-27",
      category: "News Articles",
      image: braveLogo,
      containImage: true,
      slug: "reflections-freedom-28-years",
      externalUrl: "https://brave-girl.org/?p=5627"
    },
    {
      id: 15,
      title: "Fly High Angel",
      excerpt: "Another young woman's life was taken.",
      content: "Another young woman's life was taken. In a community where violence claims too many lives too soon, we mourn the loss of another angel. This tribute honours her memory and calls on all of us to work towards a future where no more young lives are cut short by senseless violence.",
      author: "BRAVE Team",
      date: "2022-01-14",
      category: "News Articles",
      image: braveLogo,
      containImage: true,
      slug: "fly-high-angel",
      externalUrl: "https://brave-girl.org/?p=5620"
    },
    {
      id: 16,
      title: "Solidarity in Elevating Human Dignity",
      excerpt: "16 Days of Activism is a time when we reflect as a nation and show solidarity and join the world in calling for an end to Gender-Based Violence.",
      content: "16 Days of Activism is a time when we reflect as a nation and show solidarity and join the world in calling for an end to Gender-Based Violence under the banner 'Orange the World: End Violence Against Women Now!' This is a critical time to raise awareness, educate our communities, and take action against the scourge of gender-based violence that affects so many women and girls.",
      author: "BRAVE Team",
      date: "2021-12-09",
      category: "News Articles",
      image: theslinPhoto,
      slug: "solidarity-elevating-human-dignity",
      externalUrl: "https://brave-girl.org/?p=5611"
    },
    {
      id: 17,
      title: "Ending Violence against Women and Girls",
      excerpt: "Hi my name Fairoza Alia Gennison, 16 years old.",
      content: "Hi my name Fairoza Alia Gennison, 16 years old. As a young woman growing up in our community, I have witnessed the devastating impact of violence against women and girls. It is time for us to speak up, stand together, and demand an end to all forms of violence. Every girl deserves to feel safe in her home, school, and community.",
      author: "Fairoza Alia Gennison",
      date: "2021-12-08",
      category: "News Articles",
      image: fairozaPhoto,
      slug: "ending-violence-women-girls",
      externalUrl: "https://brave-girl.org/?p=5608"
    },
    {
      id: 18,
      title: "Blinded By Love Yet Scattered In Pieces",
      excerpt: "Blinded by love and scattered in pieces.",
      content: "Blinded by love and scattered in pieces. This powerful piece explores the complex realities of relationships, love, and loss experienced by young women in our community. Through honest storytelling, we shed light on the emotional journeys that shape our lives and the strength we find to pick up the pieces and move forward.",
      author: "Youth Reporter",
      date: "2021-11-29",
      category: "News Articles",
      image: mountainTopPhoto,
      slug: "blinded-by-love-scattered-pieces",
      externalUrl: "https://brave-girl.org/?p=5600"
    },
    {
      id: 19,
      title: "Interview with Patsy Daniels by Audery February",
      excerpt: "Audery February, BRAVE Senior Leader, interviewed Patsy Daniels as part of BRAVE's Women's month focus on inspirational women.",
      content: "Audery February, BRAVE Senior Leader, interviewed Patsy Daniels as part of BRAVE's Women's month focus on inspirational women. Patsy Daniels shares her journey, the challenges she has overcome, and her advice for young women who aspire to make a difference in their communities.",
      author: "Audery February",
      date: "2021-09-10",
      category: "News Articles",
      image: patsyPhoto,
      containImage: true,
      slug: "interview-patsy-daniels",
      externalUrl: "https://brave-girl.org/?p=5588"
    },
    {
      id: 20,
      title: "From Manenberg to University of the Western Cape",
      excerpt: "As we come to the end of women's month, we reflect on why this month is so detrimental for all women and girls.",
      content: "As we come to the end of women's month, we reflect on why this month is so detrimental for all women and girls. This story follows the inspiring journey of a young woman from Manenberg who made it to the University of the Western Cape, proving that with determination and support, girls from our community can achieve their academic dreams.",
      author: "BRAVE Team",
      date: "2021-09-03",
      category: "News Articles",
      image: michePhoto,
      slug: "manenberg-to-uwc",
      externalUrl: "https://brave-girl.org/?p=5582"
    },
    {
      id: 21,
      title: "A Young Leader pens a powerful statement on Gender-Based Violence in South Africa",
      excerpt: "Imagine not being able to take a morning run, not being able to wear your favourite shirt, not being able to go to the post office.",
      content: "Imagine not being able to take a morning run, not being able to wear your favourite shirt, not being able to go to the post office. Imagine not being able to live freely and always feel confined because your body and its politics are those of others. Now imagine being a woman in South Africa. For centuries, women in this country have fought for their seat at the table, and yet we continue to face unimaginable challenges.",
      author: "Youth Reporter",
      date: "2021-08-25",
      category: "News Articles",
      image: michePhoto2,
      slug: "young-leader-statement-gbv",
      externalUrl: "https://brave-girl.org/?p=5555"
    },
    {
      id: 22,
      title: "Interview with Audery February by Traci Hurling",
      excerpt: "Traci Hurling interviewed Audery February, as part of BRAVE Rock Girl's women's month focus on inspirational women, both are BRAVE Senior Leaders.",
      content: "Traci Hurling interviewed Audery February, as part of BRAVE Rock Girl's women's month focus on inspirational women, both are BRAVE Senior Leaders. Audery February joined BRAVE 8 years ago at the age of 14. She is a registered tour guide for Escape+Explore, a Cape Town tourism company and the 2020 winner of the Rise Africa award for Up-and-Coming Rising Star at the We Are Africa gathering.",
      author: "Traci Hurling",
      date: "2021-08-24",
      category: "News Articles",
      image: auderyInterviewPhoto,
      containImage: true,
      slug: "interview-audery-february",
      externalUrl: "https://brave-girl.org/?p=5572"
    },
    {
      id: 23,
      title: "Interview with Mary Magdalene Tal by Ameera Allie",
      excerpt: "Ameera Allie, BRAVE Senior Leader, interviewed Mary Magdalene Tal as part of BRAVE Rock Girl's women's month focus on inspirational women.",
      content: "Ameera Allie, BRAVE Senior Leader, interviewed Mary Magdalene Tal as part of BRAVE Rock Girl's women's month focus on inspirational women. Mary, a compassionate, dedicated woman who advocates for human rights and a seeker for justice for all humankind. Mary Tal is the founder and Executive Director of Whole World Women Association, an organization that aims to create safe and nurturing spaces for refugee and migrant women.",
      author: "Ameera Allie",
      date: "2021-08-19",
      category: "News Articles",
      image: ameeraPhoto,
      containImage: true,
      slug: "interview-mary-magdalene-tal",
      externalUrl: "https://brave-girl.org/?p=5567"
    },
    {
      id: 24,
      title: "BRAVE Stories: Conquering Faded Fears, Learning from Bob the Turtle, and Facing Oppressive Realities",
      excerpt: "\"Your Respect is My Strength\" - BRAVE Rock Girl stories from the road of adventure, resilience, and impact.",
      content: "\"Your Respect is My Strength\" By Isis Amusa, United States BRAVE Rock Girl. It's 7:30 AM, 1:30 AM in the United States. I should be in bed, but I'm here, I'm finally here. Soon after jumping off the bus, we all gather around a bench made by Rock Girl BRAVE in previous years. It reads, \"Your Respect is My Strength\" and \"You Strike a Woman, You Strike a Rock.\"",
      author: "BRAVE Team",
      date: "2018-07-23",
      category: "News Articles",
      image: isisPhoto,
      slug: "brave-stories-conquering-fears",
      externalUrl: "https://brave-girl.org/?p=5467"
    },
    {
      id: 25,
      title: "BRAVE Fifth Annual Road Trip",
      excerpt: "We just kicked off our fifth BRAVE Road Trip! This year we bring girls from three countries: USA, Tanzania and South Africa.",
      content: "We just kicked off our fifth BRAVE Road Trip! This year we bring girls from three countries; USA, Tanzania and South Africa. The girls will surf with other girls from Masiphumele, sleep under the stars in the Cederberg, explore the trails and whales at De Hoop, and meet and interview inspiring girls and iconic women leaders along the way. Trained as youth reporters, filmmakers and photographers, the girls document their journey.",
      author: "BRAVE Team",
      date: "2018-07-19",
      category: "News Articles",
      image: roadTripBusPhoto,
      slug: "brave-fifth-annual-road-trip",
      externalUrl: "https://brave-girl.org/BRAVE_Fifth_Annual_Road_Trip"
    },
    {
      id: 26,
      title: "BRAVE partners with Escape+Explore at We Are Africa",
      excerpt: "BRAVE Rock Girl Audery February was selected as the first BRAVE Adventure Guide to train full-time with Escape+Explore adventure travel company.",
      content: "BRAVE Rock Girl Audery February was selected as the first BRAVE Adventure Guide to train full-time with Escape+Explore adventure travel company during the recent We Are Africa conference. Audery led travel experts and journalists from around the world up Table Mountain for a sunrise concert, on stand up paddle boards for morning yoga, and around the Cape Peninsula in the BRAVE mobile studio.",
      author: "BRAVE Team",
      date: "2018-05-31",
      category: "News Articles",
      image: auderyProfilePhoto,
      slug: "brave-escape-explore-we-are-africa",
      externalUrl: "https://brave-girl.org/?p=5130"
    },
    {
      id: 27,
      title: "BRAVE Rock Girl alums leading the way",
      excerpt: "In late May, four graduates of BRAVE began teaching after school Rock Girl workshops to the next generation of girl leaders.",
      content: "In late May, four graduates of BRAVE began teaching after school Rock Girl workshops to the next generation of girl leaders. Lee-Anne Jenkins, Kelly Petersen, Ferlin du Preez, and Audery February are inspiring 40 girls between the ages of 10-13 to follow in their footsteps, ensuring that they know how to stay safe and healthy, speak up, and stay in school.",
      author: "BRAVE Team",
      date: "2018-05-31",
      category: "News Articles",
      image: alumsPhoto,
      slug: "brave-alums-leading-way",
      externalUrl: "https://brave-girl.org/?p=5127"
    },
    {
      id: 28,
      title: "BRAVE IN THE NEWS",
      excerpt: "BRAVE trains girls to become leaders who speak up and demand change. As youth reporters, the girls document their own stories.",
      content: "BRAVE trains girls to become leaders who speak up and demand change. As youth reporters, the girls document their own stories, and record other girls' stories to advocate for solutions to the challenges they face, including gangsterism, sexual violence, lack of sanitation, poor reproductive health care, HIV-AIDS, and teen pregnancy. The BRAVE Road Trips resonate with people across South Africa, and the globe.",
      author: "BRAVE Team",
      date: "2018-05-31",
      category: "News Articles",
      image: braveNewsPhoto,
      slug: "brave-in-the-news",
      externalUrl: "https://brave-girl.org/?p=5110"
    },
    {
      id: 29,
      title: "Stories from the road of adventure, resilience, and impact",
      excerpt: "BRAVE was founded by a group of ten year old girls from one of the most dangerous communities in Africa.",
      content: "Stories from the road of adventure, resilience, and impact. BRAVE was founded by a group of ten year old girls from one of the most dangerous communities in Africa who experienced gang violence, poverty, sexual assault, lack of opportunities, and entrenched gender inequality every day. Unable to participate in a running program after school, they decided to create their own safe space, then start exploring their world.",
      author: "BRAVE Team",
      date: "2018-05-31",
      category: "News Articles",
      image: storiesFromRoadPhoto,
      slug: "stories-from-the-road",
      externalUrl: "https://brave-girl.org/?p=5108"
    },
    {
      id: 30,
      title: "'Rock Girls' exchange messages of hope",
      excerpt: "A message of hope from one distraught community to another was exchanged when 12 girls from the Cape Flats visited Bredasdorp for Youth Day.",
      content: "A message of hope from one distraught community to another was exchanged when 12 girls from the Cape Flats visited Bredasdorp for Youth Day. The Rock Girls brought their stories of resilience and courage, exchanging messages of solidarity and hope with young people facing similar challenges in another community.",
      author: "BRAVE Team",
      date: "2018-05-22",
      category: "News Articles",
      image: rockGirlsPhoto,
      slug: "rock-girls-messages-hope",
      externalUrl: "https://brave-girl.org/?p=4614"
    },
  ];

  const categories = ["All", "News Articles", "Uncategorized"];
  
  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const videoStories = [
    {
      title: "Tamzin Abrahams",
      description: "A story about assault, bravery and being a survivor.",
      videoId: "YQv-rzB2x6U",
      image: "/attached_assets/portrait-1.jpg"
    },
    {
      title: "Miché Williams", 
      description: "A story about role models, resilience and black girl magic.",
      videoId: "fQ1Njor0TYg",
      image: micheVideoPhoto
    },
    {
      title: "Amahn Heuvel",
      description: "A story about inspiration, gratitude, and moving on.",
      videoId: "TBGObOWdacw", 
      image: "/attached_assets/Amahn Heuvel Alumni jpg_1754034990616.jpg"
    },
    {
      title: "Odwa Bomela",
      description: "A story about loneliness, reflection and personal growth.",
      videoId: "CuX5Z785iDw",
      image: "/attached_assets/portrait-3.jpg"
    },
    {
      title: "Lee-Anne Jenkins",
      description: "A story about healing, growth, and self-love.",
      videoId: "j8xpSDQ9d2M",
      image: "/attached_assets/Lee-Anne Jenkins Leader_1754315118418.JPG"
    },
    {
      title: "Audery February",
      description: "A story about gang violence in Cape Town, and a call for peace.",
      videoId: "7YqddTcUYqo",
      image: auderyVideoPhoto,
      imagePosition: "object-[center_25%]"
    }
  ];

  return (
    <>
      <Helmet>
        <title>The BRAVE Blog | Youth Reporters Speaking Truth</title>
        <meta 
          name="description" 
          content="As youth reporters, BRAVE girls document their stories and advocate for solutions to challenges including gangsterism, sexual violence, and teen pregnancy."
        />
        <meta property="og:title" content="The BRAVE Blog | Youth Reporters Speaking Truth" />
        <meta property="og:description" content="BRAVE girls speak out for girls who don't have a voice through powerful storytelling and advocacy." />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <div className="min-h-screen bg-white relative">


        {/* Hero Section */}
        <section 
          className="relative text-white py-20 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/attached_assets/IMG_1476_1754904869466.JPG')`,
            backgroundPosition: "center top"
          }}
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">THE BRAVE BLOG</h1>
              <p className="text-lg text-gray-100 max-w-3xl mx-auto leading-relaxed">
                As youth reporters, the girls document their own stories, and record other girls' stories to advocate for solutions to the challenges they face, including gangsterism, sexual violence, lack of sanitation, poor reproductive health care, HIV-AIDS, and teen pregnancy. BRAVE girls speak out for girls who don't have a voice.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content with Sidebar Layout */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
              
              {/* Left Sidebar */}
              <div className="lg:w-1/4 w-full">
                <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-4">
                  {/* Category Navigation */}
                  <nav className="space-y-1">
                    <button
                      onClick={() => {
                        setSelectedCategory("All");
                        setVisiblePosts(6);
                      }}
                      className={`block w-full text-left py-2 px-3 text-sm font-bold uppercase tracking-wide mb-4 transition-colors ${
                        selectedCategory === "All" 
                          ? "bg-brave-teal text-white rounded" 
                          : "text-gray-800 hover:bg-gray-100 rounded"
                      }`}
                    >
                      ALL POSTS
                    </button>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide">
                      NEWS ARTICLES
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedCategory("News Articles");
                        setVisiblePosts(6);
                      }}
                      className={`block w-full text-left py-2 px-3 text-sm rounded transition-colors ${
                        selectedCategory === "News Articles" 
                          ? "bg-brave-teal text-white" 
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      News Articles
                    </button>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-4 mt-6 uppercase tracking-wide">
                      TRAVEL
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedCategory("Travel");
                        setVisiblePosts(6);
                      }}
                      className={`block w-full text-left py-2 px-3 text-sm rounded transition-colors ${
                        selectedCategory === "Travel" 
                          ? "bg-brave-teal text-white" 
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      Travel
                    </button>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-4 mt-6 uppercase tracking-wide">
                      UNCATEGORIZED
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedCategory("Uncategorized");
                        setVisiblePosts(6);
                      }}
                      className={`block w-full text-left py-2 px-3 text-sm rounded transition-colors ${
                        selectedCategory === "Uncategorized" 
                          ? "bg-brave-teal text-white" 
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      Uncategorized
                    </button>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-4 mt-6 uppercase tracking-wide">
                      WORKSHOPS
                    </h3>
                    <button
                      onClick={() => {
                        setSelectedCategory("Workshops");
                        setVisiblePosts(6);
                      }}
                      className={`block w-full text-left py-2 px-3 text-sm rounded transition-colors ${
                        selectedCategory === "Workshops" 
                          ? "bg-brave-teal text-white" 
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      Workshops
                    </button>
                  </nav>
                  
                  {/* Latest Posts Section */}
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide">
                      LATEST POSTS
                    </h3>
                    <div className="space-y-3">
                      {blogPosts.slice(0, 4).map((post) => (
                        <div key={post.id} className="flex gap-3">
                          <img 
                            src={post.image} 
                            alt={post.title}
                            className="w-16 h-12 object-cover object-top rounded flex-shrink-0"
                          />
                          <div>
                            <h4 className="text-sm font-medium text-gray-800 leading-tight line-clamp-2">
                              {post.title.toLowerCase()}
                            </h4>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Main Content Area */}
              <div className="lg:w-3/4 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredPosts.slice(0, visiblePosts).map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow duration-300 border-gray-200">
                      <div className={`rounded-t-lg overflow-hidden ${post.containImage ? 'bg-red-600' : 'bg-gray-200'}`} style={{ aspectRatio: '4/3' }}>
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className={`w-full h-full ${post.containImage ? 'object-contain' : 'object-cover object-top'}`}
                        />
                      </div>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between mb-3">
                          <div className="text-2xl font-bold text-teal-600">
                            {new Date(post.date).getDate()}
                            <div className="text-xs font-normal text-gray-500 uppercase tracking-wide">
                              {new Date(post.date).toLocaleDateString('en-US', { month: 'long' })}
                            </div>
                          </div>
                        </div>
                        <CardTitle className="text-lg leading-tight hover:text-teal-600 transition-colors cursor-pointer">
                          {post.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0 pb-4">
                        <Badge variant="outline" className="mb-3 text-xs text-teal-600 border-teal-200">
                          {post.category}
                        </Badge>
                        <CardDescription className="text-sm text-gray-600 leading-relaxed">
                          {post.excerpt}
                        </CardDescription>
                      </CardContent>
                      <CardFooter className="pt-0">
                        <Button 
                          variant="link" 
                          className="p-0 h-auto text-teal-600 hover:text-teal-700 font-medium"
                          onClick={() => {
                            if (post.externalUrl) {
                              window.open(post.externalUrl, '_blank', 'noopener,noreferrer');
                            } else {
                              setSelectedPost(post.id);
                              setIsDialogOpen(true);
                            }
                          }}
                        >
                          Read More
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
                
                {/* Load More Section inside main content */}
                {visiblePosts < filteredPosts.length && (
                  <div className="mt-8 text-center">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white px-8"
                      onClick={() => setVisiblePosts(prev => Math.min(prev + 3, filteredPosts.length))}
                    >
                      Load More
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Video Stories Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Video Stories from Our Girls
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videoStories.map((story, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden relative">
                    <img 
                      src={story.image} 
                      alt={story.title}
                      className={`w-full h-full object-cover ${story.imagePosition || 'object-top'}`}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <div 
                        className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center cursor-pointer hover:bg-opacity-100 transition-all"
                        onClick={() => {
                          setSelectedVideo(story.videoId);
                          setIsVideoDialogOpen(true);
                        }}
                      >
                        <div className="w-0 h-0 border-l-[12px] border-l-teal-600 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                      </div>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{story.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {story.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why BRAVE Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto items-center">
              
              {/* Text Content - Left Side */}
              <div className="space-y-8">
                <h2 className="text-3xl font-bold font-montserrat text-brave-gray">
                  WHY BRAVE
                </h2>
                <div className="space-y-6">
                  <div className="text-lg leading-relaxed text-gray-700 space-y-4">
                    <p>
                      BRAVE is a registered South African NPO and is awaiting approval as a 501(c)3 non-profit organization in the United States. BRAVE uses an innovative, unconventional model, taking girls living on the frontlines of some of the most violent and impoverished communities in Africa on life-changing road trips to empower and inspire them to become girl leaders and decision makers.
                    </p>
                    <p>
                      Creating girl leaders who are educated, resilient, safe and empowered leads to lower birth rates, improved reproductive and maternal health and lowered HIV transmission, and increased economic opportunities for girls, and everyone. Your support will help us continue our work and expand our capacity to reach even more girls and their families.
                    </p>
                  </div>
                  
                  <div className="bg-teal-50 p-6 rounded-lg border-l-4 border-brave-teal">
                    <h3 className="text-xl font-semibold mb-4 text-brave-teal font-montserrat">Help us raise funds for:</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Supplies, petrol, and equipment needed to go on our Road Trips</li>
                      <li>• Training for girls as youth reporters, photographers, and journalists</li>
                      <li>• Equipment to document and record girls' stories, including cameras, phones, printers, and computers</li>
                      <li>• Hiring of full-time social worker to support our girls</li>
                      <li>• Scholarships for continuing education</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Background Image - Right Side */}
              <div className="relative">
                <div 
                  className="h-96 lg:h-[500px] bg-cover bg-center bg-no-repeat rounded-lg shadow-lg"
                  style={{
                    backgroundImage: `url('/attached_assets/image_1756718579586.png')`,
                    backgroundPosition: 'center 30%'
                  }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg"></div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Blog Post Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            {selectedPost && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold mb-4">
                    {blogPosts.find(post => post.id === selectedPost)?.title}
                  </DialogTitle>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <span>By {blogPosts.find(post => post.id === selectedPost)?.author}</span>
                    <span>•</span>
                    <span>{new Date(blogPosts.find(post => post.id === selectedPost)?.date || '').toLocaleDateString()}</span>
                    <Badge variant="outline" className="text-xs text-teal-600 border-teal-200">
                      {blogPosts.find(post => post.id === selectedPost)?.category}
                    </Badge>
                  </div>
                </DialogHeader>
                <div className={`rounded-lg overflow-hidden mb-6 ${blogPosts.find(post => post.id === selectedPost)?.containImage ? 'bg-red-600' : 'bg-gray-200'}`} style={{ aspectRatio: '4/3' }}>
                  <img 
                    src={blogPosts.find(post => post.id === selectedPost)?.image} 
                    alt={blogPosts.find(post => post.id === selectedPost)?.title}
                    className={`w-full h-full ${blogPosts.find(post => post.id === selectedPost)?.containImage ? 'object-contain' : 'object-cover object-top'}`}
                  />
                </div>
                <DialogDescription className="text-base text-gray-700 leading-relaxed">
                  {blogPosts.find(post => post.id === selectedPost)?.content}
                </DialogDescription>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Video Dialog */}
        <Dialog open={isVideoDialogOpen} onOpenChange={setIsVideoDialogOpen}>
          <DialogContent className="max-w-4xl p-0">
            {selectedVideo && (
              <div className="aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="rounded-lg"
                ></iframe>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}