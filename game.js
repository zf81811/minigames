// Block Escape - Sliding Puzzle Game

class BlockEscape {
    constructor() {
        this.currentLevel = 1;
        this.moveCount = 0;
        this.gameBoard = document.getElementById('gameBoard');
        this.blocks = [];
        this.draggingBlock = null;
        this.dragStartX = 0;
        this.dragStartY = 0;
        this.blockStartX = 0;
        this.blockStartY = 0;
        this.cellSize = 0;
        this.moveHistory = []; // 用于撤销功能
        
        // 绑定事件
        this.bindEvents();
        
        // 加载游戏进度
        this.loadProgress();
        
        // 初始化游戏
        this.initGame();
    }
    
    // 绑定事件
    bindEvents() {
        // 重新开始
        document.getElementById('restartBtn').addEventListener('click', () => this.restartLevel());
        
        // 上一关/下一关
        document.getElementById('prevLevelBtn').addEventListener('click', () => this.prevLevel());
        document.getElementById('nextLevelBtn').addEventListener('click', () => this.nextLevel());
        
        // 撤销
        document.getElementById('undoBtn').addEventListener('click', () => this.undo());
        
        // 关卡选择
        document.getElementById('levelSelectBtn').addEventListener('click', () => this.showLevelSelect());
        document.getElementById('closeModalBtn').addEventListener('click', () => this.closeLevelSelect());
        
        // 重置进度
        document.getElementById('resetProgressBtn').addEventListener('click', () => this.resetProgress());
        
        // 胜利弹窗按钮
        document.getElementById('nextLevelWinBtn').addEventListener('click', () => {
            this.closeWinModal();
            this.nextLevel();
        });
        document.getElementById('restartWinBtn').addEventListener('click', () => {
            this.closeWinModal();
            this.restartLevel();
        });
        document.getElementById('selectLevelWinBtn').addEventListener('click', () => {
            this.closeWinModal();
            this.showLevelSelect();
        });
        
        // 点击弹窗背景关闭
        document.getElementById('levelModal').addEventListener('click', (e) => {
            if (e.target.id === 'levelModal') this.closeLevelSelect();
        });
        
        // 窗口大小改变
        window.addEventListener('resize', () => this.resizeBoard());
    }
    
    // 初始化游戏
    initGame() {
        this.resizeBoard();
        this.loadLevel(this.currentLevel);
    }
    
    // 调整棋盘大小
    resizeBoard() {
        const boardWidth = this.gameBoard.offsetWidth;
        const boardHeight = this.gameBoard.offsetHeight;
        
        // 计算单元格大小（棋盘是4x5）
        this.cellSize = Math.min(boardWidth / 4, boardHeight / 5);
        
        // 重新定位所有方块
        this.blocks.forEach(block => this.updateBlockPosition(block));
    }
    
    // 加载关卡
    loadLevel(level) {
        this.currentLevel = level;
        this.moveCount = 0;
        this.moveHistory = [];
        
        // 清空棋盘
        this.gameBoard.innerHTML = '';
        this.blocks = [];
        
        // 获取关卡数据
        const levelData = LEVELS[level - 1];
        if (!levelData) {
            alert('关卡不存在！');
            return;
        }
        
        // 创建方块
        levelData.blocks.forEach((blockData, index) => {
            const blockEl = document.createElement('div');
            blockEl.className = `block ${blockData.type}`;
            blockEl.textContent = blockData.name;
            blockEl.dataset.index = index;
            
            const block = {
                element: blockEl,
                x: blockData.x,
                y: blockData.y,
                width: blockData.width,
                height: blockData.height,
                type: blockData.type,
                name: blockData.name
            };
            
            this.blocks.push(block);
            this.gameBoard.appendChild(blockEl);
            this.updateBlockPosition(block);
            
            // 绑定拖拽事件
            this.bindBlockDrag(block);
        });
        
        // 更新界面
        this.updateUI();
    }
    
    // 更新方块位置
    updateBlockPosition(block) {
        block.element.style.left = (block.x * this.cellSize) + 'px';
        block.element.style.top = (block.y * this.cellSize) + 'px';
        block.element.style.width = (block.width * this.cellSize) + 'px';
        block.element.style.height = (block.height * this.cellSize) + 'px';
    }
    
    // 绑定方块拖拽事件
    bindBlockDrag(block) {
        const el = block.element;
        
        // 鼠标事件
        el.addEventListener('mousedown', (e) => this.startDrag(e, block));
        
        // 触摸事件
        el.addEventListener('touchstart', (e) => this.startDrag(e, block), {passive: false});
    }
    
    // 开始拖拽
    startDrag(e, block) {
        e.preventDefault();
        
        // 保存初始位置（用于撤销）
        const originalState = this.saveState();
        
        this.draggingBlock = block;
        block.element.classList.add('dragging');
        
        // 获取起始位置
        const touch = e.touches ? e.touches[0] : e;
        this.dragStartX = touch.clientX;
        this.dragStartY = touch.clientY;
        this.blockStartX = block.x;
        this.blockStartY = block.y;
        
        // 绑定移动和结束事件
        const moveHandler = (e) => this.onDrag(e);
        const endHandler = (e) => {
            this.endDrag(e, originalState);
            document.removeEventListener('mousemove', moveHandler);
            document.removeEventListener('mouseup', endHandler);
            document.removeEventListener('touchmove', moveHandler);
            document.removeEventListener('touchend', endHandler);
        };
        
        document.addEventListener('mousemove', moveHandler);
        document.addEventListener('mouseup', endHandler);
        document.addEventListener('touchmove', moveHandler, {passive: false});
        document.addEventListener('touchend', endHandler);
    }
    
    // 拖拽中
    onDrag(e) {
        if (!this.draggingBlock) return;
        
        e.preventDefault();
        
        const touch = e.touches ? e.touches[0] : e;
        const deltaX = touch.clientX - this.dragStartX;
        const deltaY = touch.clientY - this.dragStartY;
        
        // 计算新位置
        let newX = this.blockStartX + Math.round(deltaX / this.cellSize);
        let newY = this.blockStartY + Math.round(deltaY / this.cellSize);
        
        // 限制在棋盘范围内
        newX = Math.max(0, Math.min(4 - this.draggingBlock.width, newX));
        newY = Math.max(0, Math.min(5 - this.draggingBlock.height, newY));
        
        // 检查是否可以移动到新位置
        if (this.canMoveTo(this.draggingBlock, newX, newY)) {
            this.draggingBlock.x = newX;
            this.draggingBlock.y = newY;
            this.updateBlockPosition(this.draggingBlock);
        }
    }
    
    // 结束拖拽
    endDrag(e, originalState) {
        if (!this.draggingBlock) return;
        
        this.draggingBlock.element.classList.remove('dragging');
        
        // 检查是否移动了位置
        if (this.draggingBlock.x !== this.blockStartX || this.draggingBlock.y !== this.blockStartY) {
            // 记录移动
            this.moveHistory.push(originalState);
            this.moveCount++;
            this.updateUI();
            
            // 检查是否胜利
            this.checkWin();
        }
        
        this.draggingBlock = null;
    }
    
    // 检查方块是否可以移动到指定位置
    canMoveTo(block, x, y) {
        // 检查边界
        if (x < 0 || y < 0 || x + block.width > 4 || y + block.height > 5) {
            return false;
        }
        
        // 检查与其他方块是否重叠
        for (let otherBlock of this.blocks) {
            if (otherBlock === block) continue;
            
            if (this.isOverlapping(
                x, y, block.width, block.height,
                otherBlock.x, otherBlock.y, otherBlock.width, otherBlock.height
            )) {
                return false;
            }
        }
        
        return true;
    }
    
    // 检查两个矩形是否重叠
    isOverlapping(x1, y1, w1, h1, x2, y2, w2, h2) {
        return !(x1 + w1 <= x2 || x2 + w2 <= x1 || y1 + h1 <= y2 || y2 + h2 <= y1);
    }
    
    // 检查是否胜利
    checkWin() {
        const targetBlock = this.blocks.find(b => b.type === 'target');
        
        // 目标方块到达底部中间位置（x:1, y:3）
        if (targetBlock && targetBlock.x === 1 && targetBlock.y === 3) {
            // 添加胜利效果
            targetBlock.element.style.animation = 'none';
            setTimeout(() => this.showWin(), 300);
        }
    }
    
    // 显示胜利弹窗
    showWin() {
        // 更新最佳记录
        const progress = this.getProgress();
        const levelProgress = progress.levels[this.currentLevel] || {};
        const bestMoves = levelProgress.bestMoves || Infinity;
        const isNewRecord = this.moveCount < bestMoves;
        
        if (isNewRecord || !levelProgress.completed) {
            progress.levels[this.currentLevel] = {
                completed: true,
                bestMoves: Math.min(this.moveCount, bestMoves)
            };
            
            // 解锁下一关
            if (this.currentLevel < LEVELS.length) {
                progress.maxLevel = Math.max(progress.maxLevel, this.currentLevel + 1);
            }
            
            this.saveProgress(progress);
        }
        
        // 显示胜利信息
        document.getElementById('winMoves').textContent = this.moveCount;
        document.getElementById('winBest').textContent = progress.levels[this.currentLevel].bestMoves;
        document.getElementById('newRecordMsg').style.display = isNewRecord ? 'block' : 'none';
        document.getElementById('winModal').classList.add('active');
    }
    
    // 关闭胜利弹窗
    closeWinModal() {
        document.getElementById('winModal').classList.remove('active');
    }
    
    // 撤销
    undo() {
        if (this.moveHistory.length === 0) {
            return;
        }
        
        const previousState = this.moveHistory.pop();
        this.restoreState(previousState);
        this.moveCount = Math.max(0, this.moveCount - 1);
        this.updateUI();
    }
    
    // 保存状态
    saveState() {
        return this.blocks.map(block => ({
            x: block.x,
            y: block.y
        }));
    }
    
    // 恢复状态
    restoreState(state) {
        state.forEach((pos, index) => {
            this.blocks[index].x = pos.x;
            this.blocks[index].y = pos.y;
            this.updateBlockPosition(this.blocks[index]);
        });
    }
    
    // 重新开始关卡
    restartLevel() {
        this.loadLevel(this.currentLevel);
    }
    
    // 上一关
    prevLevel() {
        if (this.currentLevel > 1) {
            this.loadLevel(this.currentLevel - 1);
        }
    }
    
    // 下一关
    nextLevel() {
        if (this.currentLevel < LEVELS.length) {
            this.loadLevel(this.currentLevel + 1);
        }
    }
    
    // 显示关卡选择
    showLevelSelect() {
        const progress = this.getProgress();
        const grid = document.getElementById('levelGrid');
        grid.innerHTML = '';
        
        LEVELS.forEach((level, index) => {
            const btn = document.createElement('button');
            btn.className = 'level-btn';
            btn.textContent = level.level;
            
            const levelNum = level.level;
            const levelProgress = progress.levels[levelNum] || {};
            
            // 设置按钮状态
            if (levelNum <= progress.maxLevel) {
                if (levelProgress.completed) {
                    btn.classList.add('completed');
                } else if (levelNum === this.currentLevel) {
                    btn.classList.add('current');
                } else {
                    btn.classList.add('unlocked');
                }
                
                btn.addEventListener('click', () => {
                    this.loadLevel(levelNum);
                    this.closeLevelSelect();
                });
            } else {
                btn.disabled = true;
            }
            
            grid.appendChild(btn);
        });
        
        document.getElementById('levelModal').classList.add('active');
    }
    
    // 关闭关卡选择
    closeLevelSelect() {
        document.getElementById('levelModal').classList.remove('active');
    }
    
    // 重置进度
    resetProgress() {
        if (confirm('Are you sure you want to reset all progress?')) {
            localStorage.removeItem('block_escape_progress');
            this.currentLevel = 1;
            this.loadLevel(1);
            alert('Progress has been reset!');
        }
    }
    
    // 获取进度
    getProgress() {
        const saved = localStorage.getItem('block_escape_progress');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            maxLevel: 1,
            levels: {}
        };
    }
    
    // 保存进度
    saveProgress(progress) {
        localStorage.setItem('block_escape_progress', JSON.stringify(progress));
    }
    
    // 加载进度
    loadProgress() {
        const progress = this.getProgress();
        this.currentLevel = Math.min(progress.maxLevel, LEVELS.length);
    }
    
    // 更新界面
    updateUI() {
        document.getElementById('currentLevel').textContent = this.currentLevel;
        document.getElementById('moveCount').textContent = this.moveCount;
        
        const progress = this.getProgress();
        const levelProgress = progress.levels[this.currentLevel] || {};
        document.getElementById('bestMoves').textContent = levelProgress.bestMoves || '-';
        
        // 更新按钮状态
        document.getElementById('prevLevelBtn').disabled = this.currentLevel === 1;
        document.getElementById('nextLevelBtn').disabled = this.currentLevel === LEVELS.length;
        document.getElementById('undoBtn').disabled = this.moveHistory.length === 0;
    }
}

// 初始化游戏
let game;
window.addEventListener('DOMContentLoaded', () => {
    game = new BlockEscape();
});

