import prisma from '../config/db.js';

/**
 * GET /api/articles
 * Query params: space, category, tag, search, contentType, page, limit, sort
 */
export async function getArticles(req, res, next) {
  try {
    const {
      space,
      category,
      tag,
      search,
      contentType,
      page = 1,
      limit = 10,
      sort = 'latest',
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    // Build Prisma where conditions
    const where = {
      isPublished: true,
    };

    if (space) {
      where.space = {
        slug: space,
      };
    }

    if (category) {
      where.category = {
        slug: category,
      };
    }

    if (tag) {
      where.tags = {
        some: {
          tag: {
            slug: tag,
          },
        },
      };
    }

    if (contentType) {
      where.contentType = contentType;
    }

    if (search && search.trim()) {
      const q = search.trim();
      where.OR = [
        { title: { contains: q } },
        { summary: { contains: q } },
      ];
    }

    // Build sort order
    let orderBy = { createdAt: 'desc' };
    if (sort === 'views') {
      orderBy = { viewCount: 'desc' };
    } else if (sort === 'readTime') {
      orderBy = { readTimeMinutes: 'asc' };
    }

    // Execute queries in parallel
    const [totalCount, articles] = await Promise.all([
      prisma.article.count({ where }),
      prisma.article.findMany({
        where,
        skip,
        take: limitNum,
        orderBy,
        select: {
          id: true,
          slug: true,
          title: true,
          summary: true,
          contentType: true,
          readTimeMinutes: true,
          isFeatured: true,
          viewCount: true,
          createdAt: true,
          updatedAt: true,
          space: {
            select: {
              id: true,
              slug: true,
              name: true,
            },
          },
          category: {
            select: {
              id: true,
              slug: true,
              name: true,
            },
          },
          tags: {
            select: {
              tag: {
                select: {
                  id: true,
                  slug: true,
                  name: true,
                },
              },
            },
          },
        },
      }),
    ]);

    // Format response
    const formattedArticles = articles.map((a) => ({
      ...a,
      tags: a.tags.map((t) => t.tag),
    }));

    return res.status(200).json({
      success: true,
      data: formattedArticles,
      pagination: {
        page: pageNum,
        limit: limitNum,
        totalCount,
        totalPages: Math.ceil(totalCount / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/articles/featured
 */
export async function getFeaturedArticles(req, res, next) {
  try {
    const articles = await prisma.article.findMany({
      where: {
        isPublished: true,
        isFeatured: true,
      },
      take: 6,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        slug: true,
        title: true,
        summary: true,
        contentType: true,
        readTimeMinutes: true,
        isFeatured: true,
        viewCount: true,
        createdAt: true,
        space: {
          select: {
            id: true,
            slug: true,
            name: true,
          },
        },
        category: {
          select: {
            id: true,
            slug: true,
            name: true,
          },
        },
        tags: {
          select: {
            tag: {
              select: {
                id: true,
                slug: true,
                name: true,
              },
            },
          },
        },
      },
    });

    const formatted = articles.map((a) => ({
      ...a,
      tags: a.tags.map((t) => t.tag),
    }));

    return res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/articles/:slug
 */
export async function getArticleBySlug(req, res, next) {
  try {
    const { slug } = req.params;

    const article = await prisma.article.findUnique({
      where: { slug },
      include: {
        space: {
          select: {
            id: true,
            slug: true,
            name: true,
          },
        },
        category: {
          select: {
            id: true,
            slug: true,
            name: true,
            description: true,
          },
        },
        tags: {
          select: {
            tag: {
              select: {
                id: true,
                slug: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!article || !article.isPublished) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'ARTICLE_NOT_FOUND',
          message: `No published article found with slug: ${slug}`,
        },
      });
    }

    // Increment viewCount asynchronously without blocking response
    prisma.article
      .update({
        where: { id: article.id },
        data: { viewCount: { increment: 1 } },
      })
      .catch((err) => console.error('[Article View Increment Error]', err));

    // Fetch up to 3 related articles from the same space
    const related = await prisma.article.findMany({
      where: {
        spaceId: article.spaceId,
        id: { not: article.id },
        isPublished: true,
      },
      take: 3,
      select: {
        id: true,
        slug: true,
        title: true,
        summary: true,
        readTimeMinutes: true,
        contentType: true,
        category: {
          select: {
            name: true,
            slug: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      data: {
        ...article,
        tags: article.tags.map((t) => t.tag),
        relatedArticles: related,
      },
    });
  } catch (error) {
    next(error);
  }
}
