const coursesData = [
    {
        id: 'hiit',
        name: '全身燃脂 HIIT 挑战',
        coach: '张伟',
        duration: '25分钟',
        difficulty: '中级',
        calories: 320,
        participants: '12.4k+',
        type: '减脂',
        part: '全身',
        cover: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
        description: '高强度间歇训练，快速燃烧卡路里，提升心肺功能。适合想要快速减脂的人群。',
        exercises: [
            { name: '开合跳', sets: '30次 × 4组' },
            { name: '高抬腿', sets: '30次 × 4组' },
            { name: '波比跳', sets: '20次 × 4组' },
            { name: '登山者', sets: '30秒 × 4组' }
        ]
    },
    {
        id: 'squat',
        name: '深蹲与核心力量强化',
        coach: '李明',
        duration: '40分钟',
        difficulty: '高级',
        calories: 450,
        participants: '8.9k+',
        type: '增肌',
        part: '腿部',
        cover: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600',
        description: '全面强化下肢力量，打造完美腿部线条，增强核心稳定性。',
        exercises: [
            { name: '杠铃深蹲', sets: '12次 × 4组' },
            { name: '弓步蹲', sets: '10次 × 4组' },
            { name: '臀桥', sets: '15次 × 4组' },
            { name: '平板支撑', sets: '60秒 × 3组' }
        ]
    },
    {
        id: 'yoga',
        name: '晨间舒缓瑜伽流',
        coach: '王静',
        duration: '15分钟',
        difficulty: '初级',
        calories: 120,
        participants: '5.7k+',
        type: '塑形',
        part: '全身',
        cover: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600',
        description: '唤醒身体，舒缓压力，提升柔韧性和平衡感。',
        exercises: [
            { name: '猫牛式', sets: '10次 × 2组' },
            { name: '下犬式', sets: '30秒 × 3组' },
            { name: '战士一式', sets: '30秒 × 3组' },
            { name: '婴儿式放松', sets: '60秒' }
        ]
    },
    {
        id: 'chest',
        name: '撕裂胸肌：进阶增肌计划',
        coach: '刘洋',
        duration: '45分钟',
        difficulty: '高级',
        calories: 420,
        participants: '10.2k+',
        type: '增肌',
        part: '胸部',
        cover: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
        description: '本课程由专业健身教练团队设计，专注于胸部肌肉的围度增长与形态塑造。结合了大重量复合动作与孤立刺激，通过科学的容量管理，助你突破增肌瓶颈期。',
        exercises: [
            { name: '哑铃平地卧推', sets: '12次 × 4组' },
            { name: '上斜哑铃飞鸟', sets: '15次 × 3组' },
            { name: '杠铃窄距卧推', sets: '10次 × 4组' },
            { name: '绳索夹胸', sets: '20次 × 3组' }
        ]
    },
    {
        id: 'back',
        name: '背部力量雕刻',
        coach: '陈强',
        duration: '35分钟',
        difficulty: '中级',
        calories: 380,
        participants: '7.8k+',
        type: '增肌',
        part: '背部',
        cover: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
        description: '全面训练背部肌群，打造倒三角身材，改善体态。',
        exercises: [
            { name: '引体向上', sets: '8次 × 4组' },
            { name: '杠铃划船', sets: '12次 × 4组' },
            { name: '坐姿划船', sets: '15次 × 3组' },
            { name: '直臂下拉', sets: '12次 × 3组' }
        ]
    },
    {
        id: 'abs',
        name: '六块腹肌养成计划',
        coach: '赵磊',
        duration: '20分钟',
        difficulty: '中级',
        calories: 280,
        participants: '15.3k+',
        type: '塑形',
        part: '腹部',
        cover: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600',
        description: '科学训练腹部肌群，打造清晰腹肌线条。',
        exercises: [
            { name: '卷腹', sets: '20次 × 4组' },
            { name: '仰卧抬腿', sets: '15次 × 4组' },
            { name: '俄罗斯转体', sets: '20次 × 3组' },
            { name: '平板支撑', sets: '60秒 × 3组' }
        ]
    }
];

let favorites = [];

function goToDetail(courseId) {
    localStorage.setItem('selectedCourse', courseId);
    window.location.href = 'detail.html';
}

function goBack() {
    window.history.back();
}

function toggleFavorite(event, courseId) {
    event.stopPropagation();
    const button = event.currentTarget;
    const icon = button.querySelector('i');
    
    if (favorites.includes(courseId)) {
        favorites = favorites.filter(id => id !== courseId);
        icon.classList.remove('fas', 'active');
        icon.classList.add('far');
    } else {
        favorites.push(courseId);
        icon.classList.remove('far');
        icon.classList.add('fas', 'active');
        icon.style.color = '#FF6B6B';
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

function toggleDetailFavorite() {
    const icon = document.getElementById('favoriteIcon');
    const courseId = localStorage.getItem('selectedCourse');
    
    if (favorites.includes(courseId)) {
        favorites = favorites.filter(id => id !== courseId);
        icon.classList.remove('fas');
        icon.classList.add('far');
        icon.style.color = '';
    } else {
        favorites.push(courseId);
        icon.classList.remove('far');
        icon.classList.add('fas');
        icon.style.color = '#FF6B6B';
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

function searchCourses() {
    const input = document.getElementById('searchInput');
    const filter = input.value.toLowerCase();
    const courses = document.querySelectorAll('.course-item');
    
    courses.forEach(course => {
        const title = course.querySelector('.course-item-title').textContent.toLowerCase();
        if (title.includes(filter)) {
            course.style.display = 'block';
        } else {
            course.style.display = 'none';
        }
    });
}

function filterByDifficulty(difficulty) {
    const tags = document.querySelectorAll('.filter-tags:first-child .filter-tag');
    tags.forEach(tag => tag.classList.remove('active'));
    event.target.classList.add('active');
    
    const courses = document.querySelectorAll('.course-item');
    
    if (difficulty === 'all') {
        courses.forEach(course => course.style.display = 'block');
        return;
    }
    
    courses.forEach(course => {
        const level = course.querySelector('.badge-level').textContent;
        if (level === difficulty) {
            course.style.display = 'block';
        } else {
            course.style.display = 'none';
        }
    });
}

function filterByPart(part) {
    const tags = document.querySelectorAll('.filter-tags:last-child .filter-tag');
    tags.forEach(tag => tag.classList.remove('active'));
    event.target.classList.add('active');
    
    const courses = document.querySelectorAll('.course-item');
    
    if (part === 'all') {
        courses.forEach(course => course.style.display = 'block');
        return;
    }
    
    const partMap = {
        '全身': ['全身'],
        '胸部': ['胸部'],
        '背部': ['背部'],
        '腿部': ['腿部'],
        '腹部': ['腹部']
    };
    
    courses.forEach(course => {
        const type = course.querySelector('.badge-type').textContent;
        if (type === '减脂' || type === '塑形' || partMap[part].includes(course.dataset.part)) {
            course.style.display = 'block';
        } else {
            course.style.display = 'none';
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
        favorites = JSON.parse(savedFavorites);
    }
    
    const selectedCourseId = localStorage.getItem('selectedCourse');
    if (selectedCourseId && document.getElementById('favoriteIcon')) {
        const icon = document.getElementById('favoriteIcon');
        if (favorites.includes(selectedCourseId)) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            icon.style.color = '#FF6B6B';
        }
    }
    
    const favoriteButtons = document.querySelectorAll('.course-favorite');
    favoriteButtons.forEach(button => {
        const courseId = button.dataset.courseId;
        if (courseId && favorites.includes(courseId)) {
            const icon = button.querySelector('i');
            icon.classList.remove('far');
            icon.classList.add('fas');
            icon.style.color = '#FF6B6B';
        }
    });
});